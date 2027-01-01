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
x^\top Lx=\sum_{i\lt j}w_{ij}(x_i-x_j)^2\geq0.
$$

Thus \(L\) is positive semidefinite. Its kernel consists of vectors constant on each connected component of the positive-weight support graph.

## MAT-001-04 — Heat-kernel entropy

For eigenvalues \(\lambda_i\) of a finite symmetric Laplacian and \(t>0\), define \(Z=\sum_i e^{-t\lambda_i}\), \(p_i=e^{-t\lambda_i}/Z\), and \(S=-\sum_i p_i\log p_i\).

$$
S=\log Z+t\mathbb E_p[\lambda],\qquad
-\frac{dS}{d\log t}=t^2\mathrm{Var}_p(\lambda).
$$

Differentiate the partition function: \(d\log Z/dt=-\mathbb E_p[\lambda]\) and \(d\mathbb E_p[\lambda]/dt=-\mathrm{Var}_p(\lambda)\). Natural logarithms are used.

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
w=\Delta\mathrm{round}(y/\Delta),\qquad |w-y|\leq\Delta/2.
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

## MAT-003 — Topology, spectral theory and persistence

Established mathematical facts only. The following nine entries distinguish elementary derivations from invoked published theorems. All complexes and matrices are finite unless otherwise specified.

### MAT-003-01 — Abstract simplicial complex

A simplicial complex K is a collection of finite vertex subsets closed under taking subsets. Its dimension is the maximum of |sigma|-1 over its nonempty simplices. For a simple graph G, the clique complex consists of its complete vertex subsets. Every subset of a clique is a clique, proving closure. The clique complex is not generally determined by graph homology alone.

### MAT-003-02 — Dominated vertex and strong collapse

Let v and w be distinct vertices of K. If every maximal simplex containing v also contains w, deleting v is an elementary strong collapse. The vertex map r sends v to w and fixes all other vertices. For every simplex sigma, the union of sigma and r(sigma) is a simplex, since any maximal simplex containing v contains w. Hence r is simplicial and the inclusion composed with r is contiguous to the identity. The geometric realizations are homotopy equivalent. For a clique complex this dominance condition is equivalent to closed-neighborhood inclusion N[v] subset N[w].

### MAT-003-03 — Strong core

Repeated elementary strong collapses terminate because each removes one vertex. A complex with no dominated vertices is minimal under these operations. The strong-core uniqueness theorem states that minimal complexes of the same strong homotopy type are simplicially isomorphic. This is an invoked theorem, not a full proof here. Ordinary homotopy equivalence alone does not imply strong-core isomorphism.

### MAT-003-04 — Eigenvalue interlacing

For a real symmetric n by n matrix A with ascending eigenvalues lambda_i, and an n by m matrix Q with orthonormal columns, the eigenvalues mu_i of Q^T A Q satisfy

$$
\lambda_i\leq\mu_i\leq\lambda_{i+n-m},\qquad 1\leq i\leq m.
$$

The Courant–Fischer minimum over i-dimensional subspaces restricted to im(Q) gives the lower bound; the maximum over (m-i+1)-dimensional subspaces restricted to im(Q) gives the upper bound. An arbitrary nonorthonormal restriction does not satisfy this statement without modification.

### MAT-003-05 — Cheeger inequality

For a connected undirected nonnegatively weighted graph with at least two vertices and positive degrees, define conductance h as the minimum over nonempty proper vertex sets of cut weight divided by the smaller of the two volumes. If mu_2 is the second smallest eigenvalue of the normalized Laplacian, the standard Cheeger inequality is

$$
\frac{\mu_2}{2}\leq h\leq\sqrt{2\mu_2}.
$$

The lower bound follows by inserting a degree-centered two-valued indicator into the normalized Rayleigh quotient: mu_2 is at most cut(S,S^c)(1/vol(S)+1/vol(S^c)), which is at most twice the conductance of S. The upper bound invokes the standard sweep-cut theorem; its full proof is not reproduced here.

### MAT-003-06 — Spectral sparsification

The Batson–Spielman–Srivastava theorem gives, for a weighted undirected graph G on n vertices and real d>1, a reweighted subgraph H with at most ceil(d(n-1)) edges and

$$
L_G\preceq L_H\preceq
\left(\frac{\sqrt d+1}{\sqrt d-1}\right)^2 L_G.
$$

Here the order is the positive-semidefinite matrix order. Multiplying H's weights by (1-1/sqrt(d))^2 yields lower and upper factors (1-1/sqrt(d))^2 and (1+1/sqrt(d))^2 respectively. This rescaling is elementary algebra; the existence theorem is invoked, not reproved. The vertex set is unchanged.

### MAT-003-07 — Sublevel filtration

For a continuous real function f on a topological space X, define X_f(t)={x in X:f(x)<=t}. If s<=t then X_f(s) is contained in X_f(t). Applying homology in a fixed degree over a fixed field produces a persistence module with structure maps induced by inclusion. Functoriality gives identity and composition laws.

### MAT-003-08 — Interleaving from uniform error

For functions f,g on the same space with finite uniform distance delta=||f-g||_infinity,

$$
X_f(t)\subseteq X_g(t+\delta),\qquad
X_g(t)\subseteq X_f(t+\delta).
$$

Indeed f(x)<=t implies g(x)<=f(x)+delta<=t+delta, and conversely with f,g exchanged. The two compositions are inclusions shifted by 2 delta, so the induced homology modules are delta-interleaved. This does not directly compare functions on unrelated spaces.

### MAT-003-09 — Bottleneck stability

For continuous tame functions f,g on a common triangulable space, in a fixed homological degree over a field, the persistence stability theorem gives

$$
d_B(D(f),D(g))\leq\|f-g\|_\infty.
$$

The bottleneck distance minimizes the maximum L-infinity matching cost, allowing matching to the diagonal and respecting essential classes. The interleaving argument above establishes the input comparison; the diagram matching theorem is an invoked dependency, not an elementary consequence without additional hypotheses.

### Reference pointers and validation boundary

- Barmak and Minian, Strong homotopy types, nerves and collapses, Discrete & Computational Geometry (2012).
- Chung, Spectral Graph Theory, AMS (1997).
- Batson, Spielman and Srivastava, Twice-Ramanujan Sparsifiers: https://arxiv.org/abs/0808.0163
- Cohen-Steiner, Edelsbrunner and Harer, Stability of Persistence Diagrams, Discrete & Computational Geometry (2007).

These are bibliographic pointers, not freshly verified pinpoint citations. Elementary derivations were checked analytically; invoked deep theorems are explicitly identified. Independent review, formal verification and primary-source page checks remain pending.

## MAT-004 — Information, probability and multiscale mathematics

Public mathematical facts and independently worded elementary derivations. Logs are base two for coding lengths and natural for likelihood derivatives unless otherwise stated.

### MAT-004-01 — Minimum description length

For a finite or countable model family with specified uniquely decodable model and conditional data codes, the two-part MDL objective is

$$
\widehat M\in\arg\min_M\{\ell(M)+\ell(x\mid M)\}.
$$

Lengths are in bits. Ideal lengths -log_2 pi(M) and -log_2 p(x|M) yield -log_2[pi(M)p(x|M)], whose minimizer is a MAP model for a fixed observation and normalized discrete prior and likelihood. Ideal real lengths need not be integer code lengths. This equivalence is specific to the stated two-part construction, not all MDL methods. Existence of a minimizer is assumed.

### MAT-004-02 — Entropy and mutual information

For finite discrete variables, use base-two logarithms for entropy, mutual information and the relative entropy in this identity.

$$
H(X)=-\sum_x p(x)\log_2 p(x),\qquad
I(X;Y)=H(X)-H(X\mid Y)
=D_{\rm KL}(p_{XY}\Vert p_Xp_Y)\geq0.
$$

Use 0 log 0 = 0. Expansion of the joint probability logarithm gives the entropy identity. Nonnegativity follows from Gibbs' inequality (or Jensen's inequality applied to the negative logarithm). Equality holds exactly for independence.

### MAT-004-03 — Sufficient statistics and information

Let T=T(X) be deterministic, and let a finite random parameter Theta have a prior and conditional sampling distribution. Then

$$
I(\Theta;X)=I(\Theta;T)+I(\Theta;X\mid T).
$$

The chain rule and determinism establish the identity. If the conditional distribution of X given T is independent of Theta on the relevant support, the last term vanishes. Conversely, equality implies conditional independence under the chosen joint law; this alone need not establish sufficiency for parameter values excluded by the prior.

### MAT-004-04 — Multinomial lattice normalization

For n independent categorical draws with k categories and probabilities p_i>=0 summing to one, the count vector m has nonnegative integer entries summing to n:

$$
P(M=m)=\frac{n!}{\prod_{i=1}^k m_i!}\prod_{i=1}^k p_i^{m_i}.
$$

The coefficient counts distinct ordered sequences with the same counts. The multinomial theorem gives total probability (sum_i p_i)^n=1. Adopt 0^0=1 in this probability expression. The support lattice has binomial(n+k-1,k-1) possible count vectors before excluding zero-probability outcomes.

### MAT-004-05 — Conditioning a discrete prior

For a normalized discrete mass function q and an event A with q(A)>0,

$$
q_A(x)=\frac{q(x)\mathbf 1_A(x)}{\sum_{y\in A}q(y)}.
$$

Summation over x gives one. Simply restricting the original mass to A without division yields total mass q(A), not necessarily one. Conditioning on zero-mass events is not defined by this formula.

### MAT-004-06 — Dirichlet–multinomial conjugacy

For categorical probabilities p on the k-category simplex (k>=2), let the prior be Dirichlet(alpha), with alpha_i>0. Multiplying its density by the multinomial likelihood yields

$$
p\mid m\sim\mathrm{Dirichlet}(\alpha+m),\qquad
P(X_{n+1}=i\mid m)=\frac{\alpha_i+m_i}{\sum_j\alpha_j+n}.
$$

The first result follows by adding exponents of p_i; the second is the posterior mean of p_i. Predictive probabilities sum to one. The count coefficient is independent of p and cancels in posterior normalization.

### MAT-004-07 — Normalized hypergraph Laplacian

For a finite undirected hypergraph with binary incidence matrix B, positive edge weights W=diag(w_e), edge cardinalities D_e=diag(delta_e)>0, and weighted vertex degrees D_v=diag(sum_e w_e B_ve)>0, define

$$
L=I-D_v^{-1/2}BW D_e^{-1}B^\top D_v^{-1/2}.
$$

Writing z=D_v^{-1/2}x gives

$$
x^\top Lx=\frac12\sum_e\frac{w_e}{\delta_e}
\sum_{u,v\in e}(z_u-z_v)^2\geq0.
$$

Expansion proves the identity using the weighted degree definition. The subtracted matrix is positive semidefinite by factorization, so 0<=L<=I in semidefinite order. This is one specific normalized hypergraph construction, not a universal definition.

### MAT-004-08 — Nested Galerkin coarsening

Let L_0 be symmetric positive semidefinite and Q_j map coarse coordinates at level j into level j-1. Define L_j=Q_j^T L_{j-1}Q_j. Then

$$
L_k=(Q_1Q_2\cdots Q_k)^\top L_0(Q_1Q_2\cdots Q_k).
$$

Induction proves the identity by associativity. Each level remains positive semidefinite. This is an exact energy pullback, not a guarantee of approximation quality or graph-Laplacian structure for arbitrary Q_j.

### MAT-004-09 — Recursive multiplicative error

Suppose corresponding vectors x_j at successive levels satisfy energy comparisons E_j=x_j^T L_j x_j>=0 and

$$
(1-\epsilon_j)E_{j-1}\leq E_j\leq(1+\epsilon_j)E_{j-1},\quad 0\leq\epsilon_j\lt 1.
$$

Multiplying nonnegative bounds inductively yields

$$
E_0\prod_{j=1}^k(1-\epsilon_j)\leq E_k
\leq E_0\prod_{j=1}^k(1+\epsilon_j).
$$

For k>=1 and a target upper relative error eta>=0, equal allocation epsilon=(1+eta)^(1/k)-1 attains the upper factor exactly, provided epsilon<1. The lower factor must also be checked for the desired tolerance; no per-level estimate is established by this composition alone.

### MAT-004 — Reference and verification boundary

Bibliographic leads: Rissanen, Modeling by shortest data description (1978); Cover and Thomas, Elements of Information Theory (2006); Zhou, Huang and Schölkopf, Learning with Hypergraphs: Clustering, Classification, and Embedding (NeurIPS 2006). No pinpoint citations or direct lineage claims are asserted. All nine entries received a same-assistant analytical check of definitions, normalization, signs and assumptions. Independent review, primary-source inspection and machine verification remain pending. No private research results were transferred.

## MAT-005 — Discrete mathematics, numerical analysis and optimization

Established mathematical facts, with independently worded derivations.

### MAT-005-01 — Equivalence relations and partitions

A reflexive, symmetric and transitive relation on a set X defines classes [x] containing all elements equivalent to x. Reflexivity ensures coverage. If two classes intersect, symmetry and transitivity imply equality, so distinct classes are disjoint. Conversely, membership in the same block of a partition defines an equivalence relation. The quotient set consists of these classes.

### MAT-005-02 — Quotient metric under isometries

Let a finite group G act by isometries on a metric space (X,d). Define the distance between orbits by

$$
d_G([x],[y])=\min_{g\in G}d(x,gy).
$$

Changing representatives permutes the minimizing group elements. Symmetry follows by inversion, and the triangle inequality follows by composing minimizing isometries and applying the original triangle inequality. Since the group is finite, zero distance implies the same orbit. For arbitrary partitions, minimum pairwise distance need not satisfy the triangle inequality.

### MAT-005-03 — Partition refinement

For partitions P and Q of a nonempty set, their common refinement consists of all nonempty intersections of a block of P with a block of Q. Each element belongs to exactly one such intersection. Every partition refining both P and Q also refines this intersection partition, proving it is the coarsest common refinement.

### MAT-005-04 — Centered first difference

For a real function with five continuous derivatives near x and positive step h, Taylor expansion gives

$$
\frac{f(x+h)-f(x-h)}{2h}
=f'(x)+\frac{h^2}{6}f'''(x)+O(h^4).
$$

Subtract the two Taylor expansions through degree four and divide by 2h. Even powers cancel. The approximation is second-order accurate as h tends to zero.

### MAT-005-05 — Centered second difference

For a real function with six continuous derivatives near x,

$$
\frac{f(x+h)-2f(x)+f(x-h)}{h^2}
=f''(x)+\frac{h^2}{12}f^{(4)}(x)+O(h^4).
$$

Adding the expansions through degree five cancels odd powers. This stencil is exact for polynomials of degree at most three.

### MAT-005-06 — Explicit Euler stability

For the scalar test equation y'=lambda y with complex lambda and positive step h, explicit Euler gives

$$
y_n=(1+h\lambda)^n y_0.
$$

Repeated substitution proves the formula. Perturbations remain bounded if the amplification factor has modulus at most one and decay if its modulus is strictly below one. For real negative lambda, decay requires

$$
0\lt h\lt \frac{2}{|\lambda|}.
$$

This is a scalar absolute-stability result, not a general nonlinear convergence theorem.

### MAT-005-07 — Convex quadratic minimization

For a symmetric positive-definite real matrix A, vector b and objective F(x)=x^T A x/2-b^T x, the unique minimizer is x_* = A^{-1}b. Completing the square gives

$$
F(x)-F(x_*)=\frac12(x-x_*)^\top A(x-x_*).
$$

Positive definiteness makes the difference strictly positive away from the minimizer.

### MAT-005-08 — Equality-constrained quadratic optimization

For the preceding objective with constraint Cx=d, assume C has full row rank. The Lagrangian stationarity and feasibility equations are

$$
Ax-b+C^\top\lambda=0,\qquad Cx=d.
$$

Eliminating x gives

$$
\lambda=(CA^{-1}C^\top)^{-1}(CA^{-1}b-d).
$$

The Schur complement is positive definite by full row rank. The resulting feasible stationary point is the unique global minimizer by strict convexity.

### MAT-005-09 — Rayleigh quotient optimization

For a real symmetric matrix A with smallest and largest eigenvalues lambda_min and lambda_max, any nonzero real vector x satisfies

$$
\lambda_{\min}\leq\frac{x^\top Ax}{x^\top x}\leq\lambda_{\max}.
$$

Expand x in an orthonormal eigenbasis. The quotient is a convex combination of eigenvalues with weights equal to squared coordinates divided by squared norm. Extremes are attained by corresponding eigenvectors.

### MAT-005 — Verification boundary

Analytical checks: class intersection, orbit representative invariance and triangle inequality, partition refinement, Taylor cancellation for both stencils, scalar amplification, completion of squares, Schur complement invertibility, and eigenbasis expansion. These are same-assistant derivations of standard mathematics, not claims of novel research. Bibliographic leads: standard texts on discrete mathematics, numerical analysis and convex optimization. Primary-source pinpoint checks, independent review and live math rendering remain pending. No private research material transferred.

## MAT-006 — Matrix analysis, probability and information geometry

### MAT-006-01 — Singular value decomposition
For a real matrix A, diagonalize the positive semidefinite matrix A^T A in an orthonormal basis. For each positive eigenvalue s_i^2, define u_i=Av_i/s_i. These vectors are orthonormal. Completing the bases gives A=U Sigma V^T, with nonnegative singular values.

### MAT-006-02 — Moore–Penrose inverse
From the singular value decomposition, replace each positive singular value by its reciprocal and transpose the rectangular diagonal matrix to obtain Sigma^+. Then A^+=V Sigma^+ U^T. Multiplication verifies AA^+A=A, A^+AA^+=A^+, and symmetry of both AA^+ and A^+A.

### MAT-006-03 — Linear system conditioning
For invertible A and fixed A, let Ax=b and A(x+delta x)=b+delta b, with b nonzero. Submultiplicativity of the induced Euclidean norm gives

$$
\frac{\|\delta x\|_2}{\|x\|_2}\leq
\|A^{-1}\|_2\|A\|_2\frac{\|\delta b\|_2}{\|b\|_2}.
$$

The condition number equals the ratio of largest to smallest singular values. This bound does not cover perturbations of A.

### MAT-006-04 — Linearity of expectation
For integrable random variables X and Y and real constants a,b, integration against their probability measure yields E[aX+bY]=aE[X]+bE[Y]. Independence is not required.

### MAT-006-05 — Covariance positivity
For a random vector X with finite second moments, write mu=E[X] and C=E[(X-mu)(X-mu)^T]. For every real vector v,

$$
v^\top Cv=E[(v^\top(X-\mu))^2]\geq0.
$$

Thus C is symmetric positive semidefinite.

### MAT-006-06 — Chebyshev inequality
For finite variance and t>0, the indicator of |X-E[X]| at least t is bounded by (X-E[X])^2/t^2. Taking expectations gives

$$
P(|X-E[X]|\geq t)\leq\frac{\mathrm{Var}(X)}{t^2}.
$$

### MAT-006-07 — Relative entropy nonnegativity
For finite probability distributions p,q with q positive on the support of p, define D(p||q)=sum over p_i>0 of p_i log(p_i/q_i). The inequality -log z >= 1-z gives D(p||q) >= 1-sum over the support of p of q_i >= 0. Equality holds exactly when p=q. If q vanishes where p is positive, the divergence is infinite.

### MAT-006-08 — Fisher information
For a differentiable finite-outcome model with strictly positive probabilities p_i(theta), the score is the gradient of log p_i. Its expectation is zero by differentiation of normalization. Its second moment is

$$
I(\theta)=\sum_i\frac{\nabla p_i(\theta)\nabla p_i(\theta)^\top}{p_i(\theta)}.
$$

This matrix is positive semidefinite as a sum of positive weighted outer products.

### MAT-006-09 — Hellinger distance
For finite probability distributions, define

$$
H(p,q)=\frac{1}{\sqrt{2}}\left(\sum_i(\sqrt{p_i}-\sqrt{q_i})^2\right)^{1/2}.
$$

This is a metric because the square-root embedding is injective and the Euclidean distance satisfies the metric axioms. Expanding the square gives H^2=1-sum_i sqrt(p_i q_i), hence 0 <= H <= 1.

### MAT-006 — Verification boundary
Analytical review covers orthonormality, pseudoinverse identities, norm bounds, integration linearity, covariance positivity, indicator domination, logarithmic inequality, score normalization and Euclidean metric properties. These are standard mathematical results, not novel research claims. Independent review, primary-source pinpoint verification and live rendering remain pending.

## MAT-007 — Fourier analysis, differential equations and geometry

### MAT-007-01 — Discrete Fourier orthogonality
For N positive integer and indices 0 <= j,k < N, the geometric series gives

$$
\sum_{n=0}^{N-1}e^{2\pi i(j-k)n/N}=N\delta_{jk}.
$$

For j=k every summand is one. Otherwise the ratio is a nontrivial Nth root of unity, so the sum vanishes.

### MAT-007-02 — Discrete Parseval identity
Define X_k=N^{-1/2}\sum_n x_n e^{-2\pi i kn/N}. The Fourier matrix F satisfies F*F=I by MAT-007-01. Consequently

$$
\sum_k |X_k|^2=x^*F^*Fx=\sum_n|x_n|^2.
$$

The inverse transform is F*. This normalization is unitary.

### MAT-007-03 — Fourier differentiation
For a continuously differentiable 2π-periodic function f, define its coefficient c_k=(2π)^{-1} integral from 0 to 2π of f(x)e^{-ikx} dx. Integration by parts cancels the endpoint term by periodicity and yields c_k(f')=ik c_k(f). For twice continuously differentiable periodic f, repeating gives c_k(f'')=-k²c_k(f).

### MAT-007-04 — Linear autonomous systems
For constant square matrix A and initial vector x_0, the matrix exponential series converges absolutely in any submultiplicative matrix norm. Termwise differentiation on bounded time intervals gives

$$
x(t)=e^{tA}x_0,\qquad x'(t)=Ax(t).
$$

Uniqueness follows by differentiating e^{-tA}x(t), which is constant for every solution.

### MAT-007-05 — Spectral asymptotic stability
For a finite-dimensional constant matrix A, the zero solution of x'=Ax is asymptotically stable exactly when every eigenvalue has strictly negative real part. Over the complex numbers, a Jordan block J=λI+N with nilpotent N of index m has exponential

$$
e^{tJ}=e^{t\lambda}\sum_{j=0}^{m-1}\frac{t^jN^j}{j!}.
$$

Negative real parts dominate all polynomial factors as t tends to infinity. Conversely an eigenvector with nonnegative real part gives a solution that does not decay. For real A, at least one real or imaginary component of that complex solution fails to decay. This criterion does not exclude transient growth.

### MAT-007-06 — Heat equation energy dissipation
For a sufficiently smooth real solution u_t=κΔu on a bounded smooth domain with κ>0 and homogeneous Dirichlet or homogeneous Neumann boundary conditions, integration by parts gives

$$
\frac{d}{dt}\frac12\int_\Omega u^2\,dx=-\kappa\int_\Omega|\nabla u|^2\,dx.
$$

The boundary term vanishes under either condition. Thus squared L² energy is nonincreasing; strict decay is not asserted for constant Neumann modes.

### MAT-007-07 — Tensor contraction invariance
For a finite-dimensional vector space with basis change e'_j=e_i S^i_j (S invertible), vector components transform as v'=S^{-1}v and covector components as the row α'=αS. Hence α'v'=αSS^{-1}v=αv. The contraction is basis independent.

### MAT-007-08 — Metric transformation
For a smooth coordinate change x=x(y) with invertible Jacobian J^i_a=∂x^i/∂y^a, the covariant metric transforms as

$$
g'_{ab}=\sum_{i,j}J^i_a g_{ij}J^j_b,\qquad g'=J^\top gJ.
$$

Substitution of dx=Jdy preserves the quadratic line element. Positive definiteness is preserved because J maps nonzero vectors to nonzero vectors.

### MAT-007-09 — Levi-Civita connection coefficients
For a smooth nondegenerate metric g, metric compatibility gives ∂_i g_jk=Γ^l_ij g_lk+Γ^l_ik g_jl. In a coordinate basis, torsion freedom gives Γ^l_ij=Γ^l_ji. Adding the equations with derivative indices i and j and subtracting the equation with derivative index k yields

$$
\Gamma^m_{ij}=\frac12\sum_k g^{mk}(\partial_i g_{jk}+\partial_j g_{ik}-\partial_k g_{ij}).
$$

Substitution verifies both conditions, establishing the unique local coefficients. These coefficients are not tensor components.

### MAT-007 — Verification boundary
Nine established results with independently worded derivations. Analytical checks: geometric-series orthogonality, unitary normalization, periodic boundary cancellation, exponential convergence and uniqueness, Jordan-block decay, heat boundary flux, inverse basis transformation, metric congruence and connection symmetry/compatibility. No private research content included. Primary-source pinpoint locators, independent review, formal machine proof and live rendering remain pending.

## MAT-008 — Vector calculus, elliptic equations and variational calculus

### MAT-008-01 — Divergence theorem
For a bounded domain Ω with piecewise smooth boundary and outward unit normal n, and a continuously differentiable vector field F on a neighborhood of its closure,

$$
\int_\Omega \nabla\cdot F\,dx=\int_{\partial\Omega}F\cdot n\,dS.
$$

This is an invoked classical theorem. On a rectangular box it follows by integrating each partial derivative along its coordinate using the fundamental theorem of calculus. The general domain extension requires the divergence theorem, not merely the rectangular calculation.

### MAT-008-02 — Stokes theorem
For an oriented compact smooth surface S in three-dimensional Euclidean space with smooth boundary and a continuously differentiable field F,

$$
\int_S(\nabla\times F)\cdot n\,dS=\oint_{\partial S}F\cdot dr.
$$

The boundary orientation is induced by the surface orientation. This is an invoked theorem. In a planar coordinate patch it reduces to Green's theorem by the chain rule; contributions on internal patch boundaries cancel under consistent orientations.

### MAT-008-03 — Green identities
For twice continuously differentiable real u,v on the closure of a bounded smooth domain, apply MAT-008-01 to u∇v and subtract the identity with u,v exchanged:

$$
\int_\Omega(u\Delta v+\nabla u\cdot\nabla v)\,dx
=\int_{\partial\Omega}u\partial_n v\,dS,
$$

$$
\int_\Omega(u\Delta v-v\Delta u)\,dx
=\int_{\partial\Omega}(u\partial_n v-v\partial_n u)\,dS.
$$

The first follows from the product rule; the second cancels the symmetric gradient term.

### MAT-008-04 — Fundamental solution of the negative Laplacian
In three dimensions, let Φ(x)=1/(4π|x|) for x≠0. The radial Laplacian Φ''+2Φ'/r vanishes away from zero. On a sphere of radius ε, the outward flux of -∇Φ is one. For a smooth compactly supported test function φ, Green's second identity on the punctured domain gives

$$
\int_{\mathbb R^3}\Phi(-\Delta\varphi)\,dx=\varphi(0).
$$

Indeed the inner boundary normal points toward the origin, so the term involving φ times the normal derivative of Φ tends to φ(0); the term involving Φ times the normal derivative of φ is O(ε). Thus -ΔΦ=δ₀ distributionally, with the sign fixed by the unit flux.

### MAT-008-05 — Dirichlet uniqueness for Poisson's equation
On a bounded connected smooth domain, suppose two classical solutions satisfy -Δu=f and identical Dirichlet boundary data. Their difference w is harmonic with zero boundary values. Green's first identity gives

$$
\int_\Omega|\nabla w|^2\,dx=0.
$$

Continuity implies ∇w=0, connectedness implies w is constant, and the boundary condition makes that constant zero. This proves uniqueness, not existence.

### MAT-008-06 — Green function representation
Suppose a Dirichlet Green function G(x,y) exists for -Δ on a bounded smooth domain, with -Δ_y G(x,y)=δ_x(y) and zero boundary trace in y. For a sufficiently smooth solution -Δu=f, u=g on the boundary, Green's second identity (or its punctured-domain limit) yields

$$
u(x)=\int_\Omega G(x,y)f(y)\,dy
-\int_{\partial\Omega}g(y)\partial_{n_y}G(x,y)\,dS_y.
$$

The boundary term containing G vanishes. This representation assumes existence and sufficient regularity of G and u; it does not construct G for arbitrary domains.

### MAT-008-07 — Euler–Lagrange equation
For a twice continuously differentiable scalar Lagrangian L(t,q,v) and a smooth scalar stationary path q with fixed endpoints, take smooth variations η vanishing at the endpoints. Differentiating the action under the integral and integrating by parts gives

$$
\delta S[q;\eta]=\int_a^b
\left(L_q-\frac{d}{dt}L_v\right)\eta\,dt.
$$

The fundamental lemma of variational calculus implies L_q-dL_v/dt=0. For vector paths, use the Euclidean inner product in the first variation and apply the lemma componentwise. Stationarity alone does not establish a minimum.

### MAT-008-08 — Beltrami identity
If L(q,v) has no explicit time dependence, then along a smooth Euler–Lagrange solution,

$$
\frac{d}{dt}(v\cdot L_v-L)
=v\cdot\left(\frac{d}{dt}L_v-L_q\right)=0.
$$

Thus v·L_v-L is constant. With explicit time dependence the derivative instead equals -L_t.

### MAT-008-09 — Dirichlet energy minimization
For a bounded connected smooth domain, let u be a classical solution of -Δu=f with prescribed Dirichlet data. For smooth competitors u+w with zero boundary trace of w, define

$$
E[v]=\int_\Omega\left(\frac12|\nabla v|^2-fv\right)\,dx.
$$

Expansion and Green's first identity cancel the linear term, leaving

$$
E[u+w]-E[u]=\frac12\int_\Omega|\nabla w|^2\,dx\ge0.
$$

Equality implies w=0 by the argument in MAT-008-05. This establishes the unique minimizer in the stated competitor class conditional on existence of u.

### MAT-008 — Verification boundary
Nine established mathematical entries: two invoked integral theorems and seven derived consequences or conditional identities. Analytical checks cover orientation, product-rule cancellation, distributional normalization, boundary signs, uniqueness, first variation and energy positivity. No private research content included. Independent review, primary-source pinpoint locators, formal machine proof and rendered equation verification remain pending.

## MAT-009 — Functional analysis, Sturm–Liouville theory and weak derivatives

All inner products in this pass are real unless stated otherwise.

### MAT-009-01 — Hilbert space projection
For a closed linear subspace M of a Hilbert space H and x in H, let d be the infimum of ||x-m|| over M. A minimizing sequence m_j satisfies, by the parallelogram identity,

$$
\|m_j-m_k\|^2=2\|x-m_j\|^2+2\|x-m_k\|^2-4\|x-(m_j+m_k)/2\|^2.
$$

The last squared norm is at least d². Hence the sequence is Cauchy and converges in M to a minimizer p. Varying p along any h in M shows that the derivative at zero of ||x-p-th||² vanishes, so x-p is orthogonal to M. Orthogonality gives

$$
\|x-m\|^2=\|x-p\|^2+\|p-m\|^2.
$$

This establishes uniqueness and the orthogonal decomposition H=M plus its orthogonal complement.

### MAT-009-02 — Bessel inequality and Parseval identity
For an orthonormal sequence e_j in H, set p_N equal to the sum of the first N coefficients times their basis vectors. Orthogonality yields

$$
\|x-p_N\|^2=\|x\|^2-\sum_{j=1}^N|\langle x,e_j\rangle|^2.
$$

Nonnegativity proves Bessel's inequality. If the sequence has dense linear span, the best-approximation property implies p_N converges to x, and the infinite sum equals ||x||². Completeness is necessary for this equality for every x.

### MAT-009-03 — Riesz representation for bounded linear functionals
Let F be a bounded real linear functional on H. If F=0, its representing vector is zero. Otherwise its kernel M is closed. Choose x with F(x) nonzero and let z=x-P_M x. Then z is nonzero and F(z)=F(x). For any y, the vector y-F(y)z/F(z) belongs to M. Taking its inner product with z gives

$$
F(y)=\langle y,g\rangle,\qquad g=\frac{F(z)}{\|z\|^2}z.
$$

Cauchy–Schwarz gives ||F|| at most ||g||; evaluating at g/||g|| gives equality. Uniqueness follows by testing the difference of two representing vectors against itself.

### MAT-009-04 — Sturm–Liouville symmetry and orthogonality
On a finite interval [a,b], take p continuously differentiable and strictly positive, q and w continuous real functions with w strictly positive. Define A u=(-(pu')'+qu)/w with homogeneous Dirichlet boundary conditions on sufficiently smooth functions. In the weighted inner product,

$$
\langle u,v\rangle_w=\int_a^b uvw\,dx,
$$

integration by parts gives

$$
\langle u,Av\rangle_w=\int_a^b(pu'v'+quv)\,dx=\langle Au,v\rangle_w.
$$

For eigenfunctions with distinct eigenvalues, symmetry implies their weighted inner product vanishes. This calculation proves symmetry on the stated domain, not self-adjointness of an arbitrary operator realization.

### MAT-009-05 — Sturm–Liouville energy quotient
For a nonzero real Dirichlet eigenfunction Au=λu under MAT-009-04,

$$
\lambda=\frac{\int_a^b(p|u'|^2+q|u|^2)\,dx}{\int_a^b w|u|^2\,dx}.
$$

This follows by taking the weighted inner product with u. In particular λ is nonnegative if q is nonnegative, and strictly positive in that case because a nonzero Dirichlet function cannot be constant. No completeness assertion follows from this quotient alone.

### MAT-009-06 — Dirichlet interval spectral decomposition
For A=-d²/dx² on (0,L), L>0, with zero endpoint values, the energy quotient excludes nonpositive eigenvalues. Solving the constant-coefficient ODE and imposing the endpoints gives

$$
\lambda_n=(n\pi/L)^2,\qquad e_n(x)=\sqrt{2/L}\sin(n\pi x/L),\quad n=1,2,\ldots.
$$

Direct integration verifies orthonormality. Completeness in L²(0,L) follows from the classical Fourier completeness theorem applied to the odd extension on (-L,L). Thus every L² function has an expansion in these eigenfunctions converging in L², with coefficients given by inner products. Pointwise convergence is not asserted.

### MAT-009-07 — Distributional derivatives
A distribution T on an open set Ω is a continuous linear functional on smooth compactly supported test functions with their usual test-function topology. Its derivative is defined by

$$
(\partial_i T)(\varphi)=-T(\partial_i\varphi).
$$

For a locally integrable function u, the associated distribution acts by integration. If u is continuously differentiable, integration by parts shows that its distributional derivative agrees with the classical derivative. Compact support removes boundary terms.

### MAT-009-08 — Weak derivative of a continuous piecewise smooth function
On the real line, u(x)=|x| is locally integrable. Splitting the test-function integral at zero and integrating by parts gives

$$
u'=\mathrm{sgn}(x),\qquad u''=2\delta_0
$$

in the distributional sense. The first boundary contributions vanish because u(0)=0. For the second derivative, the jump of the sign function from -1 to +1 contributes twice the test function at zero. The second derivative is not a locally integrable function.

### MAT-009-09 — Sobolev space completeness
For an open set Ω, H¹(Ω) consists of L² functions whose first distributional derivatives are represented by L² functions. Its norm is

$$
\|u\|_{H^1}^2=\|u\|_{L^2}^2+\sum_i\|\partial_i u\|_{L^2}^2.
$$

For a Cauchy sequence u_j in this norm, completeness of L² gives limits u and g_i of the functions and derivatives respectively. For every smooth compactly supported φ, Cauchy–Schwarz permits passage to the limit in

$$
\int_\Omega u_j\partial_i\varphi\,dx=-\int_\Omega(\partial_i u_j)\varphi\,dx.
$$

Thus g_i is the weak derivative of u and convergence holds in H¹. The inner product associated with the displayed norm makes H¹ a Hilbert space. No boundary trace or embedding theorem is assumed.

### MAT-009 — Verification boundary
Nine established entries with independently worded derivations and definitions. Dependencies include Hilbert and L² completeness, the parallelogram identity, Cauchy–Schwarz, integration by parts and the invoked Fourier completeness theorem. Analytical checks cover projection existence and uniqueness, orthogonal expansion, representation norm, weighted symmetry, boundary conditions, derivative signs and weak-limit closure. Bibliographic leads: Riesz and Sz.-Nagy, Functional Analysis; Zettl, Sturm–Liouville Theory; Evans, Partial Differential Equations. Editions and pinpoint locators have not been verified. Independent review, formal machine proofs and rendered equation checks remain pending. No private research content included.


## MAT-010 — Measure theory, Banach spaces and compact operators

### MAT-010-01 — Measure continuity
A measure on a sigma algebra is a nonnegative countably additive set function with empty-set measure zero. For increasing measurable sets A_n, disjointify by taking A_1 and successive differences. Countable additivity then gives

$$
\mu\left(\bigcup_{n=1}^{\infty}A_n\right)=\lim_{n\to\infty}\mu(A_n).
$$

For decreasing measurable sets B_n with finite measure of B_1, apply the increasing result to B_1 minus B_n and subtract from the finite measure of B_1. This gives continuity from above. The finiteness condition cannot simply be omitted: the intervals [n,infinity) have infinite Lebesgue measure but empty intersection.

### MAT-010-02 — Monotone convergence
For nonnegative measurable functions f_n increasing pointwise to f, the Lebesgue integral satisfies

$$
\lim_{n\to\infty}\int f_n\,d\mu=\int f\,d\mu.
$$

Proof: monotonicity gives the upper bound. For any nonnegative finite-valued integrable simple function s bounded by f and any 0<c<1, the sets where f_n is at least cs increase to a set containing the support of s. Measure continuity applied to each level of s gives a lower bound c times the integral of s. The same argument works for nonintegrable finite-valued simple functions using extended nonnegative integrals. Let c increase to one and take the supremum over simple minorants, which defines the nonnegative integral.

### MAT-010-03 — Fatou and dominated convergence
For nonnegative measurable f_n, apply monotone convergence to the increasing sequence of tail infima to obtain

$$
\int\liminf_{n\to\infty} f_n\,d\mu\leq\liminf_{n\to\infty}\int f_n\,d\mu.
$$

If real measurable f_n converge almost everywhere to f and their absolute values are bounded almost everywhere by an integrable nonnegative g, apply Fatou to g+f_n and g-f_n. Since the integral of g is finite, subtraction yields matching lower and upper bounds:

$$
\lim_{n\to\infty}\int f_n\,d\mu=\int f\,d\mu.
$$

Applying the same result to the absolute difference, bounded by 2g, gives convergence in L¹. Pointwise convergence alone is insufficient: n times the indicator of (0,1/n) converges pointwise to zero but has integral one.

### MAT-010-04 — Completeness of Lp
For 1<=p<infinity, Lp consists of measurable functions with finite p-norm, identified up to almost-everywhere equality. From any Cauchy sequence choose a subsequence u_k with successive differences of p-norm at most 2^{-k}. Minkowski's inequality and monotone convergence show that

$$
h=\sum_{k=1}^{\infty}|u_{k+1}-u_k|,\qquad \|h\|_p\leq 1.
$$

Thus h is finite almost everywhere and the subsequence converges absolutely by telescoping to a measurable limit u. Fatou applied to finite tail sums gives

$$
\|u-u_k\|_p\leq\sum_{j=k}^{\infty}2^{-j}.
$$

The limit belongs to Lp by the triangle inequality. The original Cauchy sequence converges to the same limit, proving completeness. Minkowski's inequality is an invoked dependency.

### MAT-010-05 — Bounded linear operators and Neumann series
For Banach spaces X and Y, a linear map T from X to Y is bounded exactly when it is continuous. Its norm is the supremum of ||Tx|| over the unit ball. The forward implication follows from the norm bound, and the reverse follows by scaling the continuity estimate at zero. For bounded operators on X, composition satisfies

$$
\|ST\|\leq\|S\|\|T\|.
$$

If ||T|| is strictly below one, the series of powers converges in operator norm because the bounded operators on a Banach space form a Banach space. Multiplication of partial sums by I-T telescopes, proving

$$
(I-T)^{-1}=\sum_{k=0}^{\infty}T^k,\qquad
\|(I-T)^{-1}\|\leq\frac{1}{1-\|T\|}.
$$

Operator-space completeness follows by taking pointwise limits of operator-norm Cauchy sequences and passing the uniform norm estimate to the limit.

### MAT-010-06 — Banach contraction principle
Let X be a nonempty complete metric space and T a self-map with Lipschitz constant q in [0,1). Starting at any x_0, define x_{n+1}=Tx_n. Iteration and the triangle inequality give, for m>n,

$$
d(x_n,x_m)\leq\frac{q^n}{1-q}d(x_0,x_1).
$$

Completeness gives a limit x*, and continuity of T gives Tx*=x*. Two fixed points must have distance at most q times their distance, so they coincide. Taking m to infinity gives the same bound for the distance to x*. For q=0 the map is constant and convergence occurs after one step.

### MAT-010-07 — Compact operators and finite-rank approximation
A bounded linear map between Banach spaces is compact if the image of every bounded sequence has a convergent subsequence. Finite-rank bounded maps are compact by finite-dimensional bounded-set compactness. If compact maps T_j converge in operator norm to T, repeatedly extract subsequences on which each T_j converges, then take a diagonal subsequence. For inputs bounded by M, the distance between two T-images is at most the corresponding T_j-image distance plus 2M||T-T_j||. Choosing j first and then sufficiently late subsequence terms proves the images are Cauchy. Completeness of the codomain proves compactness of T. The converse approximation claim is not asserted for arbitrary Banach spaces.

### MAT-010-08 — Compact self-adjoint spectral theorem
For a compact self-adjoint operator K on a real or complex Hilbert space, the classical compact spectral theorem gives an orthonormal family of eigenvectors e_j for the nonzero eigenvalues, counted with multiplicity. These eigenvalues are real, have finite multiplicity and can accumulate only at zero. The orthogonal complement of their closed span is the kernel. Consequently

$$
Kx=\sum_j\lambda_j\langle x,e_j\rangle e_j
$$

with the inner product taken linear in its first argument and convergence in Hilbert norm. Orthogonality for distinct eigenvalues follows directly from self-adjointness. Infinite multiplicity at a nonzero eigenvalue would contradict compactness because the images of orthonormal eigenvectors remain separated. The same argument excludes infinitely many eigenvalues bounded away from zero. Existence and completeness of the eigenfamily are invoked parts of the spectral theorem, not proved here.

### MAT-010-09 — Fredholm equation of the second kind
For a compact self-adjoint K on a Hilbert space, consider

$$
(I-\alpha K)u=f.
$$

Take real alpha. For alpha=0 the solution is f. Otherwise, the spectral expansion in MAT-010-08 gives the coefficient equations

$$
(1-\alpha\lambda_j)\langle u,e_j\rangle=\langle f,e_j\rangle.
$$

The kernel component of u equals that of f. Solvability requires f to be orthogonal to every eigenvector with alpha times its eigenvalue equal to one. This is also sufficient: on all other eigenspaces the denominators are bounded away from zero because nonzero eigenvalues can accumulate only at zero. Dividing the coefficients therefore produces a square-summable solution. Arbitrary components in the resonant eigenspace give all solutions. Uniqueness holds precisely when the resonant eigenspace is trivial. This is the self-adjoint compact case, not a proof of the general Fredholm alternative.

### MAT-010 — Verification boundary
Nine established mathematical entries, independently worded. Analytical review covers measure continuity, convergence inequalities, completeness, operator norm estimates, contraction bounds, compactness and spectral solvability. Invoked dependencies are explicitly distinguished from reconstructed arguments. Bibliographic leads: Folland, Real Analysis; Kreyszig, Introductory Functional Analysis with Applications; Conway, A Course in Functional Analysis. Exact editions, source pages and publication identifiers remain unverified. Independent review, formal machine proofs and rendered equation verification remain pending. No private research material included.


## MAT-011 — Complex analysis, integral transforms and asymptotics

### MAT-011-01 — Cauchy–Riemann equations
For f(z)=u(x,y)+iv(x,y), complex differentiability implies that the difference quotient along the real direction equals that along the imaginary direction. Equating real and imaginary parts gives

$$
u_x=v_y,\qquad u_y=-v_x.
$$

Conversely, if u and v are real differentiable at the point and satisfy these equations there, their real linear differential is multiplication by u_x+iv_x. The real differentiability remainder is negligible relative to the modulus of the complex increment, proving complex differentiability. Existence of partial derivatives alone is insufficient.

### MAT-011-02 — Cauchy integral formula
Let f be holomorphic on a neighborhood of a closed disk, with positively oriented boundary C, and let z lie inside it. Cauchy's integral theorem applied to the region with a small disk about z removed gives equality between the outer integral and the positively oriented small-circle integral of f(w)/(w-z). Parametrizing the small circle and using continuity yields

$$
f(z)=\frac{1}{2\pi i}\oint_C\frac{f(w)}{w-z}\,dw.
$$

Differentiating under the fixed contour integral is justified locally by positive distance from the contour, giving

$$
f^{(n)}(z)=\frac{n!}{2\pi i}\oint_C\frac{f(w)}{(w-z)^{n+1}}\,dw.
$$

Cauchy's integral theorem is an invoked dependency.

### MAT-011-03 — Residue theorem
Suppose f is holomorphic on a neighborhood of a closed disk except at finitely many isolated singularities a_j strictly inside it. Excising disjoint small disks and invoking Cauchy's integral theorem reduces the outer integral to the sum of small-circle integrals. Uniform convergence of each Laurent series on its integration circle permits termwise integration; only the power -1 survives. Writing r_j for its coefficient gives

$$
\oint_C f(z)\,dz=2\pi i\sum_j r_j.
$$

At a simple pole a, r equals the limit of (z-a)f(z). The argument uses the classical Laurent expansion theorem.

### MAT-011-04 — Laplace transform of a derivative
For continuously differentiable f on the nonnegative real axis with f and f' bounded in modulus by C exp(at), define the unilateral Laplace transform for complex s with real part greater than a:

$$
F(s)=\int_0^\infty e^{-st}f(t)\,dt.
$$

Integration by parts, with the upper boundary term vanishing by exponential decay, gives

$$
\int_0^\infty e^{-st}f'(t)\,dt=sF(s)-f(0).
$$

The initial value term is essential for the unilateral convention.

### MAT-011-05 — Laplace convolution identity
For continuous functions f,g of exponential order, define h(t) as the integral of f(u)g(t-u) from zero to t. For real part of s larger than both exponential growth exponents, the transformed double integral is absolutely integrable. Changing variables to u and v=t-u and applying Fubini gives

$$
\int_0^\infty e^{-st}h(t)\,dt=F(s)G(s).
$$

The triangular domain becomes the nonnegative quadrant, where the integrand factors. Absolute integrability justifies the interchange.

### MAT-011-06 — Bromwich inversion
Let f be continuous on the nonnegative axis, of exponential order a, and choose real c>a. Extend e^{-ct}f(t) by zero for negative t. Its Fourier transform with kernel exp(-iωt) is F(c+iω). If this Fourier transform is integrable, Fourier inversion at positive t gives

$$
f(t)=\frac{e^{ct}}{2\pi}\int_{-\infty}^{\infty}e^{i\omega t}F(c+i\omega)\,d\omega.
$$

Substituting s=c+iω gives the vertical-contour inversion formula. This is a sufficient-condition version derived from the invoked Fourier inversion theorem, not a claim of absolute convergence for every Laplace transform.

### MAT-011-07 — Taylor integral remainder
For f with n+1 continuous derivatives on the interval joining a and x, repeated integration by parts starting from the fundamental theorem of calculus yields

$$
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k+
\frac{1}{n!}\int_a^x(x-t)^n f^{(n+1)}(t)\,dt.
$$

If the modulus of the final derivative is bounded by M on that interval, the remainder satisfies

$$
|R_n(x)|\leq\frac{M|x-a|^{n+1}}{(n+1)!}.
$$

The absolute-value bound applies in either direction from a.

### MAT-011-08 — Laplace's method
Let phi be real and twice continuously differentiable on a compact interval, with a unique interior minimum x_0 and phi''(x_0)=κ>0. Let g be continuous. For positive t tending to infinity,

$$
\lim_{t\to\infty}\sqrt{t}\,e^{t\phi(x_0)}
\int_a^b e^{-t\phi(x)}g(x)\,dx
=g(x_0)\sqrt{\frac{2\pi}{\phi''(x_0)}}.
$$

Outside a small neighborhood of the minimum, compactness gives a strictly positive phase gap. Inside, Taylor expansion bounds the phase difference below by a positive quadratic. Rescaling x-x_0=y/sqrt(t) and applying dominated convergence gives the Gaussian integral. The limit remains valid when g(x_0)=0, but then it does not give a nonzero leading equivalent.

### MAT-011-09 — One-dimensional stationary phase
Let g be smooth with compact support in an open interval, and phi be real smooth there with exactly one stationary point x_0 on the support, lying in the interval interior and satisfying phi''(x_0) nonzero. For positive t tending to infinity, the classical stationary-phase theorem gives

$$
\int e^{it\phi(x)}g(x)\,dx=
e^{it\phi(x_0)+i\pi\sigma/4}
g(x_0)\sqrt{\frac{2\pi}{t|\phi''(x_0)|}}+O(t^{-3/2}),
$$

where sigma is the sign of phi''(x_0). Away from the stationary point, repeated integration by parts using the nonvanishing phase derivative gives rapid decay. Locally the one-dimensional Morse change of variable makes the phase exactly quadratic, with Jacobian magnitude at the stationary point equal to the inverse square root of the absolute curvature. The leading constant follows from the oscillatory Gaussian integral, interpreted by positive Gaussian damping followed by removal of damping. The stated remainder is an invoked stationary-phase theorem conclusion, not established by the leading-order argument alone.

### MAT-011 — Verification boundary
Nine established entries with independently worded arguments. Analytical checks cover complex differential compatibility, contour orientation, Laurent coefficient selection, transform boundary terms, absolute integrability, Fourier normalization, Taylor remainder, Gaussian scaling and stationary-phase sign. Invoked theorem dependencies and unproved remainder estimates are identified. Bibliographic leads: Ahlfors, Complex Analysis; Widder, The Laplace Transform; Olver, Asymptotics and Special Functions. Exact editions and pinpoint locators remain unverified. Independent review, formal machine proofs and rendered equation checks remain pending. No private research content included.


## MAT-012 — Abstract algebra, number theory and algebraic topology

### MAT-012-01 — Lagrange's theorem
For a finite group G and subgroup H, left cosets partition G: intersecting cosets coincide, since an equality gh=kh' implies k^{-1}g belongs to H. Left multiplication bijects H with each coset. Consequently

$$
|G|=[G:H]|H|.
$$

In particular the order of an element divides the group order by applying this result to its cyclic subgroup.

### MAT-012-02 — Homomorphisms and kernels
For a group homomorphism f:G to K, the kernel N consists of elements mapped to the identity. It is a subgroup by closure under products and inverses, and is normal because

$$
f(gng^{-1})=f(g)f(n)f(g)^{-1}=e_K.
$$

The image is a subgroup of K. No finiteness assumption is required.

### MAT-012-03 — Quotient groups and the first isomorphism theorem
For a normal subgroup N of G, multiplication of cosets is well-defined by (gN)(hN)=ghN. Indeed replacing g,h by gn,hm changes gh by right multiplication by h^{-1}nhm in N. For N equal to the kernel of a homomorphism f, the map gN to f(g) is well-defined, surjective onto the image, and injective because f(g)=f(h) exactly when h^{-1}g belongs to N. Hence

$$
G/N\cong f(G).
$$

### MAT-012-04 — Modular arithmetic and inverses
For an integer m at least two, congruence modulo m identifies integers whose difference is divisible by m. Addition and multiplication preserve congruence, giving the residue ring. A residue a has a multiplicative inverse precisely when gcd(a,m)=1. Necessity follows from ab+km=1 for some integers b,k; sufficiency follows from Bezout's identity, which supplies such integers. Bezout's identity is an invoked dependency.

### MAT-012-05 — Euler's theorem
Let m be at least two and let a be coprime to m. The invertible residue classes form a finite multiplicative group of size phi(m), where phi is Euler's totient. By MAT-012-01 the order of a divides phi(m), so

$$
a^{\phi(m)}\equiv 1\pmod m.
$$

For prime p and a not divisible by p, this gives Fermat's little theorem with exponent p-1.

### MAT-012-06 — Chinese remainder theorem
Let m_i be pairwise coprime integers at least two, M their product, and M_i=M/m_i. Choose integers u_i with M_i u_i congruent to one modulo m_i, possible by MAT-012-04. For prescribed residues a_i,

$$
x=\sum_i a_i M_i u_i\pmod M.
$$

Reducing modulo m_j annihilates every summand except the jth, which gives a_j. Two solutions differ by a multiple of every m_i and therefore by a multiple of M, using pairwise coprimality. This proves existence and uniqueness modulo M.

### MAT-012-07 — Simplicial chain complexes
For a finite simplicial complex over a field F, choose orientations of simplices and let C_k be the vector space freely generated by oriented k-simplices with orientation reversal changing sign. For k at least one define the boundary on generators by

$$
\partial_k[v_0,\ldots,v_k]=
\sum_{j=0}^{k}(-1)^j[v_0,\ldots,\widehat{v_j},\ldots,v_k].
$$

The hat denotes omission. Set the degree-zero boundary to zero for ordinary, unreduced chains. For k at least two each pair of omitted vertices i,j with i less than j occurs twice in the composite, with signs (-1)^{i+j-1} and (-1)^{i+j}. They cancel, including in characteristic two. Thus

$$
\partial_{k-1}\partial_k=0.
$$

The degree-one composite is zero by definition.

### MAT-012-08 — Homology and Betti numbers
In the preceding chain complex, the boundary identity implies that the image of the next boundary lies inside the kernel of the current boundary. Define

$$
H_k=\ker\partial_k/\mathrm{im}\,\partial_{k+1}.
$$

Writing n_k for the dimension of C_k and r_k for the rank of the kth boundary, rank-nullity gives the Betti number

$$
\beta_k=\dim H_k=n_k-r_k-r_{k+1}.
$$

This dimension formula is over a field; it does not describe integral torsion.

### MAT-012-09 — Euler–Poincare identity
For a finite simplicial complex of dimension d, use ordinary homology over a field and set r_0=r_{d+1}=0. Substitution of MAT-012-08 into the alternating sum cancels every intermediate boundary rank against the adjacent degree. Hence

$$
\chi=\sum_{k=0}^{d}(-1)^k n_k
=\sum_{k=0}^{d}(-1)^k\beta_k.
$$

Here n_k counts k-simplices and chi is the Euler characteristic. The identity follows from finite-dimensional rank-nullity and does not require a manifold assumption.

### MAT-012 — Verification boundary
Nine established entries with independently worded proofs or definitions. Analytical checks cover coset partition and cardinality, normality, quotient well-definedness, modular invertibility, finite group order, simultaneous congruences, boundary sign cancellation, rank-nullity and alternating rank cancellation. Bibliographic leads: Dummit and Foote, Abstract Algebra; Hardy and Wright, An Introduction to the Theory of Numbers; Hatcher, Algebraic Topology. Exact editions and pinpoint locators remain unverified. Independent review, formal machine proofs and live rendering remain pending. No private research included.


## MAT-013 — Rings, field extensions and homology maps

### MAT-013-01 — Ideals and quotient rings
Let R be a commutative ring with identity and I an ideal. Coset addition and multiplication define R/I. If a'=a+i and b'=b+j with i,j in I, then

$$
a'b'-ab=aj+bi+ij\in I.
$$

Addition is likewise independent of representatives. The natural projection is a surjective ring homomorphism with kernel I.

### MAT-013-02 — Ring isomorphism theorem
For a unital homomorphism f:R to S of commutative rings with identity, its kernel I is an ideal: it is an additive subgroup and f(ra)=f(r)f(a)=0 whenever a belongs to I. The map from R/I to the image of f sending a+I to f(a) is well-defined, preserves operations, is surjective, and is injective by the kernel criterion. Thus

$$
R/I\cong f(R).
$$

### MAT-013-03 — Polynomial quotient normal form
Let F be a field and p a monic polynomial of degree d at least one. Polynomial division gives a unique representative of degree below d for each coset in F[x]/(p). Uniqueness follows because a nonzero multiple of p has degree at least d. Consequently the residue classes of 1,x,...,x^{d-1} form an F-basis and

$$
\dim_F F[x]/(p)=d.
$$

Polynomial division is an invoked elementary dependency.

### MAT-013-04 — Irreducibility and field construction
Under MAT-013-03, if p is irreducible, every nonzero representative a of degree below d is coprime to p. The polynomial Euclidean algorithm supplies u,v with

$$
ua+vp=1.
$$

Reduction modulo p gives an inverse of a. Conversely if p factors into two positive-degree polynomials, both factors have nonzero residue classes whose product is zero, which is impossible in a field. Thus F[x]/(p) is a field exactly when p is irreducible.

### MAT-013-05 — Tower law for field extensions
For fields F contained in K contained in L, assume both successive extension degrees are finite. Let a_i be an F-basis of K and b_j a K-basis of L. The products a_i b_j span L over F by expanding each K-coefficient in the first basis. A vanishing F-linear combination of products has all K-coefficients zero by independence of the b_j, and then all F-coefficients zero by independence of the a_i. Therefore

$$
[L:F]=[L:K][K:F].
$$

### MAT-013-06 — Finite field cardinality and Frobenius
If p is prime and h is irreducible of degree d over the field of p elements, MAT-013-03 and MAT-013-04 construct a field with q=p^d elements. Each of d coordinates has p choices. Its nonzero elements form a group of order q-1, so Lagrange's theorem gives x^q=x for every field element, including zero. In characteristic p the intermediate binomial coefficients vanish, giving

$$
(a+b)^p=a^p+b^p,\qquad (ab)^p=a^pb^p.
$$

The Frobenius map x to x^p is injective since a field has no nonzero nilpotents, and surjective by finiteness. Existence of irreducible polynomials of every degree and uniqueness of finite fields of a given size are not proved here.

### MAT-013-07 — Chain maps
For chain complexes C and D over a field, a chain map consists of degree-preserving linear maps f_k satisfying

$$
\partial^D_k f_k=f_{k-1}\partial^C_k.
$$

A cycle maps to a cycle by this identity, and a boundary maps to a boundary by the same identity one degree higher. Composition of chain maps is a chain map by substitution.

### MAT-013-08 — Induced homology maps
For a chain map f as in MAT-013-07, define its induced map by

$$
H_k(f)([z])=[f_k(z)].
$$

If two cycles differ by a boundary, their images differ by a boundary, proving independence of representatives. Linearity follows from linearity of f_k. The induced map of an identity is an identity, and the induced map of a composition equals the composition of induced maps.

### MAT-013-09 — Chain homotopy invariance
Suppose chain maps f,g from C to D admit degree-raising linear maps s_k with

$$
f_k-g_k=\partial^D_{k+1}s_k+s_{k-1}\partial^C_k.
$$

For a cycle z the second term vanishes, so f_k(z)-g_k(z) is a boundary. Therefore H_k(f)=H_k(g). This proves invariance under chain homotopy. For singular homology, the classical prism construction supplies a chain homotopy from a continuous homotopy of maps; that construction is invoked, not reconstructed here. Chain-homotopy equivalences consequently induce homology isomorphisms by MAT-013-08.

### MAT-013 — Verification boundary
Nine established entries with independently worded arguments. Analytical checks cover quotient well-definedness, kernel and image, polynomial normal forms, invertibility, extension bases, finite-field arithmetic, chain-map compatibility and homotopy cancellation. Bibliographic leads: Dummit and Foote, Abstract Algebra; Hatcher, Algebraic Topology. Editions and pinpoint locators are unverified. Independent review, formal machine proofs and live rendering remain pending. No private research included.

## MAT-QA-001 — Equation rendering audit

Baseline blob: `60d24461646976dd5a967be894067d3c58fd053019ffe71b1fbb14c06ed7ea65`. Inventory: 109 entries, 113 display equations, 226 display delimiters. Static scan: 0 equations with brace or prohibited escape/macro findings. Local MathJax SVG smoke test: 12 representative equations (including graph energy, entropy, KL, spectral bounds, modular arithmetic, chain boundaries, Green fundamental solution, connection coefficients and stationary phase), 12 passed, zero renderer errors. This is a sampled standalone renderer test, not exhaustive rendering or live GitHub/wiki verification. Remaining 101 display equations and target renderer integration require validation. No mathematical expressions modified.


## MAT-QA-005 — Mathematical correctness, first review batch

Reviewed baseline blob: `a6f1da18b9663429f1a44aad6491add00145a0f886b99dd4d5ff36497772139c`. Scope: MAT-001-01 through MAT-003-09 (19 entries). Same-assistant analytical re-derivation, not independent peer review.

| Entry | Check | Disposition |
|---|---|---|
| MAT-001-01 | Substitute QP into quadratic form; dimensions conform. | Pass |
| MAT-001-02 | Triangle and reverse triangle inequalities after applying the positive square root of L. | Pass |
| MAT-001-03 | Expand symmetric edge sum; kernel characterized by positive-weight paths. | Pass |
| MAT-001-04 | Differentiate normalized weights; expectation derivative is negative variance. | Pass |
| MAT-001-05 | One versus two occupied cross-block edges gives identical OR. | Pass |
| MAT-001-06 | Current vector has zero sum; pseudoinverse solves on constant-orthogonal space. | Pass |
| MAT-001-07 | Integrate three exponentials; common denominator gives squared difference. | Pass |
| MAT-001-08 | Chain rule in both orders; conditional independence eliminates one term. | Pass |
| MAT-001-09 | Likelihood ratio is a power of odds; constant iff exponent is zero. | Pass |
| MAT-001-10 | Nearest lattice point is at distance at most half the spacing. | Pass |
| MAT-003-01 | Downward closure follows from pairwise adjacency. | Pass |
| MAT-003-02 | Maximal-simplex extension proves contiguity; clique case follows from closed neighborhoods. | Pass |
| MAT-003-03 | Termination follows from vertex count; uniqueness requires strong-core theorem. | Theorem verification pending |
| MAT-003-04 | Both Courant–Fischer extremizations restrict to the compression subspace. | Pass, standard min-max theorem invoked |
| MAT-003-05 | Centered indicator gives lower bound; upper bound requires sweep-cut theorem. | Partial, upper theorem verification pending |
| MAT-003-06 | Rescaling ratio cancels the squared denominator; sparsifier existence invoked. | Partial, existence theorem verification pending |
| MAT-003-07 | Sublevel inclusion and homology functoriality give module laws. | Pass |
| MAT-003-08 | Uniform bound gives both inclusions and shifted compositions. | Pass |
| MAT-003-09 | Interleaving is established; diagram matching requires stability theorem. | Theorem verification pending |

15 entries pass the stated analytical checks; four retain explicit theorem dependencies requiring source-level verification. No counterexample to the stated claims identified in this batch. No equation changes. Remaining 90 entries unreviewed in this pass. Formal machine proofs and independent review remain pending. The user-reported MathJax run (113 display and 34 extracted inline equations, zero failures) is separate rendering evidence, not proof evidence.

## MAT-QA-006 — Mathematical correctness, second review batch

Baseline blob: `f973f6d9b29e4b5ed0712322cdc2e9331ae223d674e4dbe83d072ea75ae99323`. Same-assistant analytical review; no independent or formal proof certification.

| Entry | Check | Disposition |
|---|---|---|
| MAT-004-01 | Negative logarithm reverses product maximization; ideal lengths need not be integer. | Pass |
| MAT-004-02 | Expand joint log ratio using base two; Gibbs inequality gives independence equality. | Pass |
| MAT-004-03 | Determinism gives zero conditional information of T given X; prior support caveat valid. | Pass |
| MAT-004-04 | Count permutations and sum by multinomial theorem; stars and bars counts lattice. | Pass |
| MAT-004-05 | Sum restricted mass divided by event mass; zero mass excluded. | Pass |
| MAT-004-06 | Add likelihood exponents to prior exponents; predictive mean follows beta integral ratio. | Pass |
| MAT-004-07 | Expand ordered pair sum to degree term minus incidence quadratic; subtracted matrix is Gram PSD. | Pass |
| MAT-004-08 | Induct by congruence; PSD preserved. | Pass |
| MAT-004-09 | Multiply positive factors; equal upper allocation solves product equation. | Pass |
| MAT-005-01 | Intersecting classes coincide by symmetry and transitivity. | Pass |
| MAT-005-02 | Compose minimizing group elements; finiteness ensures minimum and separation. | Pass |
| MAT-005-03 | Each element has unique block pair; any common refinement lies in intersections. | Pass |
| MAT-005-04 | Taylor through degree four with O(h^5) remainder; odd terms survive. | Pass |
| MAT-005-05 | Taylor through degree five with O(h^6) remainder; even terms survive. | Pass |
| MAT-005-06 | Amplification powers bounded iff modulus at most one for arbitrary initial perturbations. | Pass |
| MAT-005-07 | Complete square; SPD gives strict positivity. | Pass |
| MAT-005-08 | Eliminate primal variable; full row rank makes Schur complement SPD. | Pass |
| MAT-005-09 | Eigenbasis gives convex combination of eigenvalues. | Pass |
| MAT-006-01 | Positive singular vectors orthonormal; zero eigenvectors map to zero; complete bases. | Pass |
| MAT-006-02 | Diagonal reciprocal verifies all four Penrose equations. | Pass |
| MAT-006-03 | Bound delta x by inverse norm and b by forward norm; nonzero b ensures nonzero x. | Pass |
| MAT-006-04 | Integrability permits linear integration. | Pass |
| MAT-006-05 | Quadratic form is expected square. | Pass |
| MAT-006-06 | Indicator dominated by squared standardized deviation. | Pass |
| MAT-006-07 | Apply negative log inequality on support; equality requires matching masses. | Pass |
| MAT-006-08 | Differentiate finite normalization; weighted outer products PSD. | Pass |
| MAT-006-09 | Injective square-root embedding; expand squared distance and use nonnegative affinity. | Pass |

Two prose clarifications applied: consistent base-two logarithms in MAT-004-02 and positive level count k in MAT-004-09. All 27 analytical checks pass with these clarifications. Display and inline equation strings unchanged. Cumulative review: 46 of 109 entries, 42 analytical passes and four outstanding theorem dependencies from MAT-QA-005. Remaining 63 entries unreviewed in this audit. Standard theorem dependencies, primary-source locators, independent review and formal machine verification remain outstanding. No private material added.

## MAT-QA-007 — Mathematical correctness and equation recovery

Baseline blob: `a5b947d7756caaa40576e124bbb777146bf53564f0f7ea97bbb98952ac7785d4`. MAT-QA-006 introduced a single-dollar opening delimiter in MAT-004-02 through JavaScript replacement-string dollar expansion. Restored the original display equation from the pre-QA-006 revision, preserving the intended prose clarification. Exact ordered display and inline equation comparison against that revision passes (147 extracted expressions). Prior claim of unchanged equation strings in MAT-QA-006 was incorrect. Fresh MathJax execution remains pending. The earlier 12-equation smoke-test assertion lacks retained execution evidence and is superseded by the user-reported 147-equation local run on the earlier source revision.

| Entry | Analytical check | Disposition |
|---|---|---|
| MAT-007-01 | Geometric series, nontrivial root of unity | Pass |
| MAT-007-02 | Unitary matrix preserves squared norm | Pass |
| MAT-007-03 | Periodic integration by parts gives positive ik factor | Pass |
| MAT-007-04 | Differentiate exponential series and inverse integrating factor | Pass |
| MAT-007-05 | Jordan polynomial times decaying exponential; eigenvector necessity | Pass |
| MAT-007-06 | Integration by parts; homogeneous boundary flux vanishes | Pass |
| MAT-007-07 | Inverse basis matrices cancel | Pass |
| MAT-007-08 | Jacobian congruence preserves quadratic form | Pass |
| MAT-007-09 | Permute compatibility equations and contract inverse metric | Pass |
| MAT-008-01 | Rectangular case follows from FTC; general theorem invoked | Theorem verification pending |
| MAT-008-02 | Induced orientation consistent; general theorem invoked | Theorem verification pending |
| MAT-008-03 | Product rule and subtraction cancel gradient term | Pass |
| MAT-008-04 | Inner normal derivative positive; unit flux and vanishing remainder | Pass |
| MAT-008-05 | Zero gradient energy and connectedness imply zero difference | Pass |
| MAT-008-06 | Green identity with negative Laplacian gives negative boundary term | Pass |
| MAT-008-07 | Differentiate action and integrate by parts; scalar notation clarified | Pass |
| MAT-008-08 | Chain rule cancels acceleration term; autonomous condition required | Pass |
| MAT-008-09 | Cross term cancels by Poisson equation; strictness by uniqueness | Pass |

18 entries reviewed: 16 analytical passes, two invoked theorem dependencies. Clarified scalar first variation and vector extension in MAT-008-07 without changing its equation. Cumulative: 64/109 reviewed, 58 analytical passes, six outstanding theorem dependencies, 45 unreviewed. Same-assistant review only; source pinpoints, independent review and formal proofs pending.
