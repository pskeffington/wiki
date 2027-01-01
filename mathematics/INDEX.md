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

For finite discrete variables,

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
p\mid m\sim\operatorname{Dirichlet}(\alpha+m),\qquad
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
(1-\epsilon_j)E_{j-1}\leq E_j\leq(1+\epsilon_j)E_{j-1},\quad 0\leq\epsilon_j<1.
$$

Multiplying nonnegative bounds inductively yields

$$
E_0\prod_{j=1}^k(1-\epsilon_j)\leq E_k
\leq E_0\prod_{j=1}^k(1+\epsilon_j).
$$

For a target upper relative error eta>=0, equal allocation epsilon=(1+eta)^(1/k)-1 attains the upper factor exactly, provided epsilon<1. The lower factor must also be checked for the desired tolerance; no per-level estimate is established by this composition alone.

### MAT-004 — Reference and verification boundary

Bibliographic leads: Rissanen, Modeling by shortest data description (1978); Cover and Thomas, Elements of Information Theory (2006); Zhou, Huang and Schölkopf, Learning with Hypergraphs: Clustering, Classification, and Embedding (NeurIPS 2006). No pinpoint citations or direct lineage claims are asserted. All nine entries received a same-assistant analytical check of definitions, normalization, signs and assumptions. Independent review, primary-source inspection and machine verification remain pending. No private research results were transferred.
