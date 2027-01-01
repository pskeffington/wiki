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

## SP-C0019 | Living skin and seawater evidence

**Open.** The target is the local complex transfer impedance of intact living torso skin in natural seawater over 1–40 Hz. A bounded primary literature search covering seawater, saltwater, immersion, saline, human skin resistance, electrode impedance, underwater ECG and in-water EIT found no eligible spectrum with known effective area and separated skin impedance. This is a search result, not proof of absence.

### Evidence ledger

| Source and locator | Observation | Use |
|---|---|---|
| [Adler et al. 2025](https://doi.org/10.1088/1361-6579/adb82c), tests in human subjects | One supine adult in a salt-added tank approximating seawater. Tight neoprene electrode belts limited water at the skin. | Thoracic immersion and current shunting context. EIT ventilation measurements cannot isolate bare skin. |
| [Graphite electrodes, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4851056/), Table 1 and methods | Human ECG in saltwater prepared to approximate 35 g/kg. | Waveform quality depends on electrodes. No skin spectrum extracted. |
| [Skin hydration dynamics, 2020](https://doi.org/10.1038/s41598-020-73684-y), Table 1 and Fig. 2 | Four volunteers, 12 forearm sites, 150 mM NaCl, 0–16 min. | Supports time dependence. Do not extrapolate kHz data or pig temperature measurements to living torso skin at 10 Hz. |
| [Evaluation of skin damage I, 1973](https://doi.org/10.1111/j.1365-2133.1973.tb02992.x), abstract only | 25 Hz, 6 square centimetres, NaCl and alkali exposures. | Low-frequency precedent. No verified seawater coefficient. |
| [Textile electrode study, 2024](https://www.sciencedirect.com/science/article/pii/S0924424724000037), abstract | Wetted textile contacts and multiple NaCl concentrations. | Contact geometry and liquid amount confound salinity. 35% is distinct from 35 g/kg. |
| [Time Evolution of the Skin–Electrode Interface, 2021](https://doi.org/10.3390/s21155210), sections 2.1–2.2, Fig. 2 and Table 1 | 14 participants, alcohol-cleaned upper arm, pre-gelled electrodes, 1 Hz to 100 kHz. | Only the fitted epidermal branch of the no-additional-treatment group enters this sensitivity run. |

### Which impedance belongs in the model?

Let $s$ denote location, $t$ exposure duration, $S$ salinity and $\Theta$ temperature. With outward normal current density in A/m² and a voltage jump in V, define

$$
Z_A(f,s,t,S,\Theta)=\frac{V_b-V_w}{j_n}\quad[\Omega\,\mathrm m^2].
$$

For a uniform single contact of area $A$, $Z_A=A Z_{skin}$. For two identical series contacts with independently known remaining series impedance, $Z_A=A(Z_{meas}-Z_{other})/2$. This requires complex subtraction, equal contacts, uniform current density and no parallel water shunt. For a parallel shunt the ideal lumped relation becomes $1/Z_{meas}=1/Z_{path}+1/Z_{shunt}$. One measured scalar magnitude cannot determine both complex paths. For parallel patches with a common voltage jump, $Z_{A,eq}=(\sum_i A_i)/(\sum_i A_i/Z_{A,i})$. For nonuniform potential, solve the local face equations in C0018.

### Living-human proxy calculation

Use a parallel epidermal resistance and capacitance per unit area. Omit gel, electrode polarization and the subcutaneous series term to avoid assigning them to the skin boundary. The existing bulk torso represents deeper tissue approximately. With $e^{i\omega t}$ and $\omega=2\pi f$,

$$
R_A=0.1R_{table},\quad C_A=10^{-5}C_{table},\quad
Z_A=\frac{R_A}{1+i\omega R_A C_A}
=\frac{R_A(1-i\omega R_A C_A)}{1+(\omega R_A C_A)^2}.
$$

The resistance input is in kΩ cm² and capacitance in nF/cm². Converted units are Ω m² and F/m². Thus $|Z_A|=R_A/\sqrt{1+(\omega R_A C_A)^2}$ and $\arg Z_A=-\arctan(\omega R_A C_A)$. Using fitted group means gives a scenario, since $T(E[R],E[C])$ need not equal $E[T(R,C)]$.

At 10 Hz insert the complex value into both the C0017 analytical transfer and every wet C0018 face. The first check is $100|3/(2.05+2Z_A)|$ with numerical SI values for the 20 cm hemisphere. The CT calculation uses the sealed superior/inferior cuts, 12 mm cells, 24 cm padding, 143,985 unknowns and 4 S/m water. The times below refer exclusively to electrode wear.

| Wear | R table | C table | Complex impedance (Ω m²) | Magnitude | Hemisphere % | CT transverse % | CT longitudinal % |
|---|---:|---:|---|---:|---:|---:|---:|
| 5 min | 86.38 | 242.62 | 3.15952 − 4.16045i | 5.22417 | 25.42024 | 14.30758 | 6.00268 |
| 8 h | 47.07 | 27.98 | 4.67499 − 0.38686i | 4.69097 | 26.25545 | 14.55413 | 6.29944 |
| 24 h | 40.90 | 34.70 | 4.05773 − 0.36184i | 4.07383 | 29.43718 | 16.21312 | 7.10475 |

All six CT solves converged. Maximum absolute net outer flux imbalance was below 3.0e-8 A for the normalized unit current moment. No new mesh convergence claim. Transfer percentages refer to the leading low-induction inverse-square coefficient relative to an ideal homogeneous half-space dipole. They describe neither detection probability nor a measured fraction of the total magnetic field.

### Reproduction with the C0018 model

Use the C0018 input files and dependencies. Set CAP=1 and OPENBLAS_NUM_THREADS=1 before running this isolated Python process.

~~~python
import model as m, numpy as np
m.samples=[(86.38,242.62),(47.07,27.98),(40.90,34.70)]
m.skin=lambda row,f:1/(1/(row[0]*.1)+2j*np.pi*f*row[1]*1e-5)
for row in m.samples:
 z=m.skin(row,10)
 print(z,abs(z),100*abs(m.transfer(z)),flush=True)
for ax in [0,2]:m.run(8,axis=ax,ids=range(3))
~~~

Retain the C0017 ex vivo and C0019 living upper-arm scenarios separately. No salinity, temperature or seawater exposure-time correction was fitted. Closing this item requires in vivo torso measurements with documented contact area, complex phase, frequency, water chemistry, temperature, duration and a method separating skin from electrode, bulk and shunt contributions. No absolute cardiac amplitude or airborne detection range follows.

## SP-C0018B | Analytical benchmark audit, whole-body gate open

The submitted calculation models a sphere in an infinite conductor and a transverse cylindrical limit. No continuous whole-body volume, mesh convergence, domain expansion, current balance or paired exterior estimators were supplied. Preserve the prior CT and skin results separately.

### Spherical harmonic transmission

For a concentric uniform spherical interface, let $\beta=\sigma_t Z_A/a$. Differentiating the Green expansion term $\mathbf r_0\cdot\mathbf r/r^3$ along $\mathbf Q$ gives $\mathbf Q\cdot\mathbf r/r^3$, independent of source offset. Higher harmonics retain offset dependence. Suppress common angular factors and write

$$
V_t=A_\ell r^{-\ell-1}+B_\ell r^\ell,\qquad V_w=D_\ell r^{-\ell-1}.
$$

At radius $a$ define $x=B_\ell a^{2\ell+1}$. Normal current continuity and the potential jump give

$$
\sigma_t[(\ell+1)A_\ell-\ell x]=\sigma_w(\ell+1)D_\ell,\qquad
A_\ell+x-D_\ell=(\ell+1)\sigma_w Z_A D_\ell/a.
$$

Eliminating $x$ yields the normalized **electric potential** coefficient

$$
\eta_\ell=\frac{\sigma_wD_\ell}{\sigma_t A_\ell}
=\frac{2\ell+1}{\ell\sigma_t/\sigma_w+(\ell+1)(1+\ell\beta)}.
$$

Order one reproduces C0017. Order two gives $5/(2\sigma_t/\sigma_w+3+6\beta)$. The transverse infinite-cylinder calculation uses radial powers $r^{-1},r$ and gives $2/(\sigma_t/\sigma_w+1+\beta)$. Neither geometry includes an intersecting waterline. Transmission above unity is relative to the homogeneous reference, not a fraction of conserved current. For real nonnegative impedance the sphere exceeds unity only for $Z_A<a(1-\sigma_t/\sigma_w)/(2\sigma_t)$, or 0.344 Ω m² for the inputs below.

The isolated spherical moment is $\mathbf m_0=\mathbf r_0\times\mathbf Q/2$ since the integral of $\mathbf r\times\nabla V$ reduces to a vanishing concentric surface term. Multiplying this moment by $1-\eta_2$ is not established as the total external magnetic moment by the scalar transmission calculation. Keep displaced electric multipoles and intrinsic loop sources distinct.

### Independent numerical check at 10 Hz

Assume $a=0.16$ m, $\sigma_t=0.22$, $\sigma_w=4$ S/m, $d=0.20$ m, $Q=37$ µA m and real $Z_A=0.10$ to $0.50$ Ω m². Both the moment and impedance interval are hypothetical. A peak transient moment does not supply its 10 Hz spectral amplitude. The isolated sphere is fully submerged with 4 cm clearance. Its transmission combined with a point-source half-space solution is a sequential approximation.

With $R=h+d$, use the preceding half-space quadrature normalized by the static limit, $\mathcal A=2R^2|\int_0^\infty k^2 e^{-kh-qd}/(k+q)\,dk|$. Substitution $x=kh$ and adaptive integration on [0,80] gave

| Height | Normalized factor | Conditional horizontal field $\mu_0 Q|\eta_1|\mathcal A/(8\pi R^2)$ |
|---|---:|---:|
| 10 m | 0.994543 | 15.47–22.77 fT |
| 100 m | 0.810234 | 130.58–192.23 aT |

### Magnetic reference correction

For the free-space dipole magnitude use $g=\sqrt{1+3\cos^2\theta}$ and $B_m=\mu_0 gm/(4\pi R^3)$. At $m=10^{-6}$ A m² the axial values are 0.18846 fT and 0.19880 aT before induction. Equatorial values are half those numbers. The submitted table used approximately equatorial scaling while the crossover equation used axial scaling. Compare the same component and geometry before claiming dominance.

Equating scalar magnitudes without induction gives $\eta_{cross}=2gm/(QR)$ and for real impedance

$$
Z_{cross}=\frac{a}{\sigma_t}\left(\frac{3QR}{4gm}-1-\frac{\sigma_t}{2\sigma_w}\right).
$$

For $g=2$ the illustrative thresholds are 102.18 and 1010.36 Ω m². An axial magnetic dipole produces vertical field overhead while a horizontal current dipole produces horizontal field there. Equal norms do not imply cancellation or equal response on one sensor axis. No garment leakage, empirical amplification or detection range is inferred.

## SP-C0019A | Prolonged seawater exposure and the 10 Hz threshold

**Empirical status — unresolved.** No retrieved primary study measured a crossing or established a lower bound for living human torso skin during prolonged natural seawater immersion. Keep two questions separate. Does the magnitude fall below 0.344 Ω m²? Does the model's effective moment exceed the uniform half-space reference? The second depends on phase and geometry.

### Search and evidence ledger

Target continuous multi-hour seawater exposure, living intact human skin, preferably torso, and local area-specific complex impedance at 10 Hz measured during exposure. To demonstrate a decrease through the threshold, require paired baseline and immersed measurements at the same site. Searched English-language indexed papers and reports using combinations of seawater, sea water, saltwater, saline, prolonged immersion, saturation diving, skin impedance, electrical resistance, skin barrier, hydration and 10 Hz. This bounded search is not a systematic review. Separate reports of injury, total-body impedance, post-exposure readings and measurements through garments from local interface measurements.

| Primary evidence | Exposure and observation | Decision |
|---|---|---|
| [Lost at sea, case history](https://pmc.ncbi.nlm.nih.gov/articles/PMC6706340/) | 75 h afloat in a 5 mm neoprene wetsuit. Clinical findings include localized skin breakdown. | Real prolonged immersion. No 10 Hz skin measurement. Injury cannot quantify intact torso impedance. |
| [Wekre et al., methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC9559868/) | Commercial saturation diving. Body impedance at 5–200 kHz for hydration assessment. | Lowest frequency 500 times the target. Neither local nor measured across the immersed skin boundary. |
| [Sea water or its components alter experimental irritant dermatitis in man, abstract](https://pubmed.ncbi.nlm.nih.gov/11301639/) | Irritant-treated forearm, 20 min seawater applications repeated daily over two weeks. Measured water loss and capacitance. | Repeated exposures cannot be summed into continuous immersion. No area-specific 10 Hz spectrum. |
| [La Count and Kasting, immersion methods and discussion](https://stacks.cdc.gov/view/cdc/195466/cdc_195466_DS1.pdf) | Six split-thickness cadaver skin samples in the immersion experiment. Reported mean resistance after 48 h in saline exceeded 100 kΩ cm², or 10 Ω m². | Ex vivo saline resistance. A mean is not a lower bound on individual magnitudes. |
| [Time Evolution of the Skin–Electrode Interface, Table 1](https://doi.org/10.3390/s21155210) | Living upper-arm skin under gelled electrodes for up to 24 h. | C0019 sensitivity comparison only. No seawater conversion. |

### Magnitude test and units

Use $e^{i\omega t}$, $\omega=20\pi$ rad/s. Let $Z_A=R+iX$ be the area-specific skin impedance after removing electrode and water-path effects. For one uniform patch of area $A$, $Z_A=A\Delta V/I$. Thus

$$
M=|Z_A|=\sqrt{R^2+X^2},\qquad
M_* =0.344\ \Omega\,\mathrm{m}^2=3440\ \Omega\,\mathrm{cm}^2=3.44\ \mathrm{k}\Omega\,\mathrm{cm}^2.
$$

The requested test is $M<M_*$. Equivalently $|Y_A|>1/M_*=2.9070$ S/m². For the **parallel** RC approximation with areal resistance $R_A$ and capacitance density $C_A$, this means

$$
R_A^{-2}+(20\pi C_A)^2>M_*^{-2}.
$$

For $R_A>M_*$ this requires $C_A>\sqrt{M_*^{-2}-R_A^{-2}}/(20\pi)$. A DC resistance or capacitance alone generally cannot classify the measured skin. A group mean of fitted parameters cannot recover individual crossing probabilities.

### Correct phase-aware spherical benchmark

For $a=0.16$ m, $\sigma_t=0.22$ S/m and $\sigma_w=4$ S/m define $c=2+\sigma_t/\sigma_w=2.055$ and $k=2\sigma_t/a=2.75$ S/m². Here k denotes a boundary coefficient, not the spatial wavenumber above. The uniform sphere gives

$$
|\eta_1|=\frac{3}{\sqrt{(c+kR)^2+(kX)^2}},\qquad
|\eta_1|>1\iff(R+c/k)^2+X^2<(3/k)^2.
$$

With $Z_A=M e^{i\phi}$, solving the quadratic $k^2M^2+2ckM\cos\phi+c^2-9=0$ gives the positive boundary

$$
M_c(\phi)=\frac{\sqrt{9-c^2\sin^2\phi}-c\cos\phi}{k}.
$$

| Absolute phase (degrees) | Unity boundary (Ω m²) |
|---:|---:|
| 0 | 0.343636 |
| 30 | 0.377771 |
| 45 | 0.425996 |
| 60 | 0.504584 |
| 90 | 0.794774 |

For a passive interface $R\ge0$, magnitudes below 0.343636… imply gain above unity at every phase, while magnitudes at or above 0.794774… cannot exceed unity. Use unrounded expressions at the boundary. The scalar 0.344 is rounded and applies to zero phase only as a model threshold. This is an effective source coefficient, not energy gain, a detection limit or a universal anatomical threshold.

### Recalculation from C0019

Insert the C0019 complex impedances into the 16 cm sphere above. This geometry differs from the 20 cm C0017 hemisphere. The three scenarios are based on group-mean fit parameters, not observed individual impedance magnitudes.

| Electrode wear | M (Ω m²) | M / 0.344 | Absolute sphere coefficient |
|---|---:|---:|---:|
| 5 min | 5.22417 | 15.19 | 0.1911 |
| 8 h | 4.69097 | 13.64 | 0.2007 |
| 24 h | 4.07383 | 11.84 | 0.2264 |

All three exceed even the largest passive-phase unity threshold. None supplies an immersion trajectory. Do not use these to infer a crossing time. For future paired measurements, a conservative crossing requires a baseline lower uncertainty bound above the target and a subsequent upper bound below it. For phase-aware inference propagate the joint uncertainty in R and X through the circle test. Preserve site, time, water composition, temperature, skin integrity, garment contact and measurement geometry.
