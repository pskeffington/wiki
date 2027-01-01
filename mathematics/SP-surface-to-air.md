# SP | Surface-to-air cardiac field mathematics

Scope through SP-C0018. This is a research notebook for a passive magnetic receiver over a person floating face up. The calculations are model predictions. No flight or human immersion validation has been performed.

## Geometry and noise

For a locally flat interface, source depth $d$, receiver height $h$ and lateral offset $\rho$, $R=\sqrt{\rho^2+(h+d)^2}$. The observation distance is not a seawater path length. At long range curvature and the electromagnetic regime must be reconsidered.

For white amplitude spectral density $S_B$, rms noise is $S_B\sqrt{\Delta f}$. At unity SNR, $\Delta f=(B/S_B)^2$. With the convention $\Delta f=1/T$, $T=(S_B/B)^2$. Estimator and coherence assumptions matter. The historical arithmetic check $100\,\mathrm{pT}(0.1/64373.76)^3=3.749\times10^{-28}\,\mathrm T$ gives $1.82\times10^{23}$ s for $0.16$ fT per square root Hz. This is a free-space magnetic dipole illustration only.

## Current dipole and magnetic dipole

Write $\mathbf R=\mathbf r-\mathbf r'$ and use the low-induction approximation.

$$
\mathbf B=\frac{\mu_0}{4\pi}\int\frac{\mathbf J(\mathbf r')\times\mathbf R}{R^3}\,dV'
$$

A primary element $\mathbf J_p=\mathbf p\delta(\mathbf r'-\mathbf r_0)$ gives $B_p=\mu_0 p\sin\theta/(4\pi R^2)$. For a compact closed solenoidal current system, $\int J_i\,dV=\oint x_iJ_n\,dS-\int x_i\nabla\cdot\mathbf J\,dV=0$. Expanding the kernel cancels the inverse-square term. With $\mathbf m=\frac12\int\mathbf r'\times\mathbf J\,dV'$ the next term is

$$
\mathbf B_3=\frac{\mu_0}{4\pi R^3}[3(\mathbf m\cdot\hat{\mathbf R})\hat{\mathbf R}-\mathbf m].
$$

A wetted body can exchange current with an extended conductor. Even when $\int J_n\,dS=0$, the first moment $\int_{wet}\mathbf r'J_n\,dS$ need not vanish. The torso-only cancellation proof then fails. For fixed coefficients $B=C_2/R^2+C_3/R^3$ the equal-magnitude distance is $|C_3/C_2|$ if both terms apply there. Neither coefficient follows from one chest measurement.

## Ideal sea half-space

In the low-induction limit, above a horizontal current dipole directly overhead, $|B|=\mu_0p/[8\pi(h+d)^2]$ from [the biomagnetic half-space equation (5)](https://pmc.ncbi.nlm.nih.gov/articles/PMC1660567/). A vertical source is silent in this ideal symmetry. [Hosaka et al. (1976)](https://pubmed.ncbi.nlm.nih.gov/978095/) discuss how torso boundaries change the normal field.

With time convention $e^{i\omega t}$, $\delta=\sqrt{2/(\omega\mu\sigma)}$, $\kappa=\omega\mu\sigma L^2=2(L/\delta)^2$. At 10 Hz and 4 S/m, $\delta=79.6$ m and $\delta/\sqrt{2}=56.3$ m. These scales do not define a sharp cutoff.

For a planar homogeneous conductor neglecting air displacement current, the transverse Fourier mode decays with $q=\sqrt{k^2+i\omega\mu\sigma}$ in water (positive real part) and $k$ in air. Continuity of the mode and its derivative for equal permeability gives the interface Green factor $e^{-kh-qd}/(k+q)$. The angular integral for a horizontal point source gives this overhead model:

$$
|B|=\frac{\mu_0p}{4\pi}\left|\int_0^\infty\frac{k^2e^{-kh-qd}}{k+q}\,dk\right|.
$$

For $q\to k$ the integral is $1/[2(h+d)^2]$. For $k\ll|q_0|$, $q_0=\sqrt{i\omega\mu\sigma}$, the leading magnitude is $2e^{-d/\delta}/(|q_0|h^3)$. The local exponent is $-d\ln|B|/d\ln h$. At 10 Hz and $d=0.1$ m the previous quadrature gave 1.990, 2.052, 2.116, 2.265, 2.614 and 2.879 at 10, 30, 50, 100, 300 and 1000 m. This separate induction calculation has not been coupled to the CT solve.

## SP-C0017 | Skin and hemisphere

Use $\mathbf J=\mathbf J_p-\sigma\nabla V$, $\nabla\cdot\mathbf J=0$, insulating dry surfaces, continuous outward current across wet skin and $V_b-V_w=Z_s j_n$. With area-specific resistance and constant-phase coefficient,

$$
Z_s=[R_s^{-1}+Q_s(i\omega)^\alpha]^{-1}.
$$

[White et al., Table I](https://doi.org/10.1007/s11095-013-1052-1) supplied intact ex vivo skin in buffered saline, seven specimens from two donors. The ordered triples $(R_s,\alpha,Q_s)$ in the paper's kΩ cm² and nF per cm² convention with the fractional time factor are

~~~text
141.8 .81 79.8
93.6  .82 68.5
93.4  .79 99.7
55.2  .83 66.5
179   .83 61.8
192   .81 70.5
69.2  .82 74.3
~~~

Multiply the first column by 0.1 and the last by 1e-5 for SI. These are proxies for living wet skin.

Reflect the insulated plane. For the horizontal first harmonic write $V_b=(C/r^2+Ar)\cos\theta$, $V_w=D\cos\theta/r^2$, $C=2p/(4\pi\sigma_b)$. At radius $a$, equate $\sigma_b(2C/a^3-A)=2\sigma_wD/a^3=j$ and $C/a^2+Aa-D/a^2=Z_sj$. Elimination gives

$$
T=\frac{2\pi\sigma_wD}{p}=\frac{3}{2+\sigma_b/\sigma_w+2\sigma_bZ_s/a}.
$$

For $a=0.20$ m, $\sigma_b=0.2$ and $\sigma_w=4$ S/m, median $100|T|$ at 1, 10, 20 and 40 Hz is 14.55, 15.36, 16.32 and 18.43 percent. Equal conductivities with transparent skin give unity. Insulated skin gives zero.

## SP-C0018 | CT-derived thoracic segment

[TotalSegmentator reference volumes](https://github.com/wasserth/TotalSegmentator/tree/88060518cc3d556fbcf1894d05f1d1e65de52277/tests/reference_files) used aorta_report/example_ct.nii.gz and pulmonary_report/models/heart.nii.gz. Matching 233 × 167 × 191 grids and affines, 1.5 mm spacing. Use largest connected region above −320 HU per slice and fill holes. Assign 0.4 S/m in the heart mask, 0.04 in internal low-density voxels below −320 HU and 0.2 elsewhere in tissue. These are assumed scalar conductivities guided by [published ECG modeling values](https://pmc.ncbi.nlm.nih.gov/articles/PMC3654639/). The lung threshold is approximate. Contrast-enhanced blood, muscle, bone and fat lack separate segmentation. This is a single cropped thorax, not a validated complete anatomy.

Face up, scanner index 1 points down. Sample every eighth voxel from (4,0,7), giving 12 mm cells. The water starts at sampled row 4. Center a unit current moment at the nearest heart centroid cell, using opposing injections $\pm1/\ell$ separated by $\ell$ metres in each horizontal orientation separately. Ground distant sides and bottom with 24 cm padding. Insulate air. Compare electrically sealed superior/inferior cut faces with the sensitivity case of exposed wet ends. Neither replaces the missing anatomy.

For cell width $\Delta$, face conductance and nodal conservation are

$$
G_{ij}=\frac{\Delta^2}{\Delta/(2\sigma_i)+\Delta/(2\sigma_j)+w_{ij}Z_s},
\qquad \sum_j G_{ij}(V_i-V_j)=I_i.
$$

Use zero skin weight internally. On wet contacts use reciprocal mean area fraction from adjacent cells, each fraction $1/\max(1,\|\hat n\|_1)$ with normals estimated from a Gaussian-smoothed indicator (1.2 cells). This approximates staircase area correction. Solve the complex system by preconditioned BiCGSTAB at relative tolerance $10^{-10}$.

In the uniform exterior water the horizontal effective moment is the leading potential coefficient, $V_w\sim\mathbf p_{eff}\cdot\mathbf r/(2\pi\sigma_w r^3)$. To estimate it, apply the divergence theorem to $x_i\mathbf J$ for each horizontal coordinate. The grounded exterior removes the outer potential term in integration by parts and the flat waterline has no horizontal normal. The remaining moment includes impressed and conductivity-boundary terms. Equivalently, measure the first moment of outward current on the grounded box:

$$
\mathbf p_{eff,L}=\sum_{b\in outer}\mathbf x_{b,\parallel} I_{b,out},
\qquad T_L=\frac{\sqrt{|p_{eff,L,x}|^2+|p_{eff,L,z}|^2}}{|p|}.
$$

Here x and z are horizontal **array** axes. This finite-domain estimate approaches the unbounded coefficient as padding increases. The corresponding leading overhead magnitude is $\mu_0 |p|T_L/(8\pi h^2)$ for distances large compared with the source and still in the low-induction regime. Percentages below describe that coefficient relative to an ideal horizontal dipole in uniform water. They are not fractions of the total measured field.

### Numerical checks at 10 Hz

Specimen 2, exposed ends unless specified. A 13 cm hemisphere gave 10.694% versus analytical 10.360% (3.22% relative difference). Transverse CT transfer changed from 10.365% to 10.058% at 9 mm resolution and to 10.591% at 36 cm padding. With uniform torso conductivity the same external shape gave 15.724%. Moving the waterline to sampled rows 2 and 6 gave 11.791% and 8.932%. The initial multigrid setup emitted denominator errors. Contiguous real arrays corrected that issue before accepted runs. These checks do not establish convergence or clinical accuracy.


| Skin specimen | Sealed transverse % | Sealed longitudinal % | Wet transverse % | Wet longitudinal % |
|---|---:|---:|---:|---:|
| 1 | 6.3900 | 2.6024 | 7.6648 | 7.7054 |
| 2 | 8.7156 | 3.6121 | 10.3651 | 10.5495 |
| 3 | 8.9853 | 3.7297 | 10.6776 | 10.8796 |
| 4 | 13.1696 | 5.6411 | 15.4189 | 16.0552 |
| 5 | 5.1758 | 2.0898 | 6.2351 | 6.2296 |
| 6 | 4.9864 | 2.0103 | 6.0117 | 5.9997 |
| 7 | 11.1105 | 4.6864 | 13.1022 | 13.4997 |
| Median | 8.7156 | 3.6121 | 10.3651 | 10.5495 |

Cut-face sensitivity dominates the longitudinal estimate. Retain both cases. The seven specimens are correlated proxies from two donors. Living seawater impedance, extended anatomy, anisotropy, cardiac source calibration, finite sea induction and aircraft noise remain unresolved.
