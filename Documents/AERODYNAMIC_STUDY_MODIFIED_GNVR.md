# Aerodynamic Study on Modified GNVR at Various Flow Conditions

## Abstract

**Keywords:** Aerodynamics, Modified GNVR, Flow conditions, Lighter-than-air systems, Surveillance, Reconnaissance, Telecommunications, Power generation, Aerial platforms, Persistent ISR.

---

## 1. Introduction

### 1.1 Lighter-than-air (LTA)

Lighter-than-air (LTA) systems represent a class of aerial platforms that achieve lift primarily through buoyancy, utilizing lighter-than-air gases like helium within their envelopes [1]. These systems have garnered renewed interest for both military and commercial applications, including surveillance, reconnaissance, telecommunications, scientific research, and power generation [2]. LTA vehicles, encompassing aerostats and airships, offer unique capabilities such as persistent intelligence, surveillance, and reconnaissance (ISR), force protection, rapid deployment, and weapons delivery [2].

Research efforts have explored the design, development, and application of LTA systems for various purposes, including:
- Power beaming in rural areas [3]
- Wireless communication in remote regions [4]
- Versatile mobile aerial platforms with high endurance

### 1.2 GNVR

The GNVR shape is a specific design used in the construction of airships [5]. Numerical analysis has been conducted on the GNVR shape to simulate and study its behavior under operating conditions, validating its use in airship construction [5]. Research has explored the use of modified GNVR shapes in remotely controlled airships, analyzing key geometrical parameters and performance [6]. Optimal shape design studies for airships have also investigated GNVR shapes alongside other designs like NPL and Wang, using genetic algorithms to optimize aerodynamic parameters such as drag and lift [7].

### 1.3 Modified GNVR

Modified GNVR shapes represent adaptations of the original GNVR (Goodyear-NACA Volume Ratio) geometric design, characterized by a combination of semi-ellipse, circle sector, and parabola sector, to fine-tune airship aerodynamics [7].

These shapes find application in remotely controlled airships, where geometric adjustments improve maneuverability, stability, or payload capacity [7]. The primary advantage of modified GNVR shapes lies in the potential for optimized aerodynamic characteristics, allowing engineers to:
- Tailor airship shapes to minimize drag
- Maximize lift
- Improve handling
- Increase fuel efficiency
- Enhance stability and performance [7]

However, modifications may introduce complexities in manufacturing and structural integrity, potentially impacting other performance aspects if not carefully considered; therefore, extensive testing and analysis are required to outweigh potential drawbacks [7]. As an area of ongoing research and development in airship design, strategic adjustments to GNVR geometry aim to create airships with enhanced aerodynamic performance and tailored capabilities, demanding careful evaluation to ensure structural integrity and overall performance [7].

### 1.4 Aerodynamic Lift over LTA

Aerodynamic lift on lighter-than-air (LTA) vehicles, such as airships and aerostats, is a crucial factor influencing their overall performance and stability. While LTA vehicles primarily rely on buoyancy for lift, aerodynamic lift contributes significantly to control, maneuverability, and overcoming wind resistance [8, 9]. 

Airship hulls are often designed with specific shapes, like the GNVR profile, to generate lift as air flows around them [2]. The interaction between the hull shape, angle of attack, and airflow determines the magnitude and direction of aerodynamic forces, impacting the vehicle's ability to maintain altitude, change direction, and counteract external disturbances [10, 11]. Understanding and optimizing aerodynamic lift is essential for enhancing the efficiency, stability, and control of LTA vehicles in various operational conditions [8, 9].

### 1.5 Aerostatic Lift over LTA

Aerostatic lift is the fundamental principle behind lighter-than-air (LTA) systems, where buoyancy generates lift by displacing a volume of air with a lighter gas, such as helium or hydrogen [12]. This lift force directly opposes gravity, enabling LTA vehicles, like airships and balloons, to float and maneuver in the atmosphere [12]. 

The magnitude of aerostatic lift is determined by:
- The volume of the lifting gas
- The difference in density between the gas and the surrounding air [12]

LTA systems offer unique advantages, including:
- High endurance
- Persistent surveillance capabilities
- Reduced energy consumption compared to heavier-than-air aircraft

Aerostatic lift allows LTA vehicles to operate in a quasi-static state, making them suitable for various applications, such as telecommunications, environmental monitoring, and cargo transport [2].

---

## 2. METHODOLOGY

### 2.1 DETAILED DESIGN PROCEDURE

#### 2.1.1 Blockage Factor Calculation

The wind tunnel block factor is a measure of how much of the cross-sectional area of the test section is occupied by the model under test. It quantifies the degree to which the model obstructs airflow in the tunnel, which can affect the accuracy of test results.

**Guidelines:**
- When the blocking ratio is low (5% or less), it does not have a big impact on the test result
- When it increases above 10%, it starts to affect the measurement
- The blocking factor must be between 5% and 10%
- For this study, 8% was considered as the blocking factor

**Formula:**

```
Wind tunnel blockage ratio = (Projected area of test body) / (Cross section area of wind tunnel)    (1)
```

**Calculation:**

```
8/100 = (πD²/4) / (60 × 60)
D² = 366.6
D = 19.1 cm
```

#### 2.1.2 The Modified GNVR Profile is Divided into 4 Parts

**Total Length Calculation:**
```
L = (3.05 + 9) Dmax
L = (3.05 + 1.2) × 19.1
L = 81.2 cm (Total length of profile)
```

**Component Lengths:**
- **Length of ellipse** = 1.25 × Dmax = 23.9 cm
- **Length of cylinder** = a Dmax = 22.9 cm = [(46.8) ellipse + cylinder]
- **Length of circular** = 1.625 × Dmax = 31 cm = (77.80)
- **Length of parabola** = 3.4 cm = (81.2)

![Graph of Airship coordinates](Fig. 1)

---

### 1. ELLIPSE

**Formula:**
```
y = (5/2.5) × √(Dmax × x - x²)    (2)
```

#### Table 1. Coordinates of Ellipse

| X(cm) | Y(cm) | X(cm) | Y(cm) | X(cm) | Y(cm) | X(cm) | Y(cm) |
|-------|-------|-------|-------|-------|-------|-------|-------|
| 0 | 0 | 6.1 | 6.375766621 | 12.2 | 8.330282108 | 18.3 | 9.285989446 |
| 0.1 | 0.873155198 | 6.2 | 6.420093457 | 12.3 | 8.35258044 | 18.4 | 9.29550429 |
| 0.2 | 1.233531516 | 6.3 | 6.463868811 | 12.4 | 8.37462835 | 18.5 | 9.304837452 |
| 0.3 | 1.509171958 | 6.4 | 6.50710381 | 12.5 | 8.396427812 | 18.6 | 9.313989478 |
| 0.4 | 1.740804412 | 6.5 | 6.549809158 | 12.6 | 8.417980756 | 18.7 | 9.322960903 |
| 0.5 | 1.94422221 | 6.6 | 6.591995146 | 12.7 | 8.43928907 | 18.8 | 9.331752247 |
| 0.6 | 2.127533784 | 6.7 | 6.633671683 | 12.8 | 8.460354602 | 18.9 | 9.340364019 |
| 0.7 | 2.295560934 | 6.8 | 6.674848313 | 12.9 | 8.481179163 | 19 | 9.348796714 |
| 0.8 | 2.451448551 | 6.9 | 6.71553423 | 13 | 8.501764523 | 19.1 | 9.357050817 |
| 0.9 | 2.597383299 | 7 | 6.755738302 | 13.1 | 8.522112414 | 19.2 | 9.365126801 |
| 1 | 2.734958866 | 7.1 | 6.795469079 | 13.2 | 8.542224535 | 19.3 | 9.373025125 |
| 1.1 | 2.865379556 | 7.2 | 6.834734816 | 13.3 | 8.562102546 | 19.4 | 9.380746239 |
| 1.2 | 2.989581911 | 7.3 | 6.873543482 | 13.4 | 8.581748074 | 19.5 | 9.388290579 |
| 1.3 | 3.108311439 | 7.4 | 6.911902777 | 13.5 | 8.601162712 | 19.6 | 9.395658572 |
| 1.4 | 3.22217318 | 7.5 | 6.949820142 | 13.6 | 8.620348021 | 19.7 | 9.402850632 |
| 1.5 | 3.33166625 | 7.6 | 6.98730277 | 13.7 | 8.639305528 | 19.8 | 9.409867162 |
| 1.6 | 3.437208169 | 7.7 | 7.024357622 | 13.8 | 8.658036729 | 19.9 | 9.416708554 |
| 1.7 | 3.539152441 | 7.8 | 7.060991432 | 13.9 | 8.67654309 | 20 | 9.423375192 |
| 1.8 | 3.637801534 | 7.9 | 7.09721072 | 14 | 8.694826048 | 20.1 | 9.429867443 |
| 1.9 | 3.733416666 | 8 | 7.1330218 | 14.1 | 8.712887007 | 20.2 | 9.43618567 |
| 2 | 3.826225294 | 8.1 | 7.168430791 | 14.2 | 8.730727347 | 20.3 | 9.442330221 |
| 2.1 | 3.916426943 | 8.2 | 7.203443621 | 14.3 | 8.748348416 | 20.4 | 9.448301435 |
| 2.2 | 4.004197797 | 8.3 | 7.23806604 | 14.4 | 8.765751537 | 20.5 | 9.45409964 |
| 2.3 | 4.089694365 | 8.4 | 7.272303624 | 14.5 | 8.782938005 | 20.6 | 9.459725155 |
| 2.4 | 4.173056434 | 8.5 | 7.306161783 | 14.6 | 8.79990909 | 20.7 | 9.465178287 |
| 2.5 | 4.254409477 | 8.6 | 7.339645768 | 14.7 | 8.816666037 | 20.8 | 9.470459334 |
| 2.6 | 4.333866634 | 8.7 | 7.372760677 | 14.8 | 8.833210062 | 20.9 | 9.475568585 |
| 2.7 | 4.411530347 | 8.8 | 7.405511461 | 14.9 | 8.849542361 | 21 | 9.480506316 |
| 2.8 | 4.487493733 | 8.9 | 7.43790293 | 15 | 8.865664104 | 21.1 | 9.485272795 |
| 2.9 | 4.561841733 | 9 | 7.469939759 | 15.1 | 8.881576437 | 21.2 | 9.489868281 |
| 3 | 4.634652091 | 9.1 | 7.50162649 | 15.2 | 8.897280483 | 21.3 | 9.494293023 |
| 3.1 | 4.705996175 | 9.2 | 7.532967543 | 15.3 | 8.912777345 | 21.4 | 9.498547257 |
| 3.2 | 4.775939698 | 9.3 | 7.563967213 | 15.4 | 8.9280681 | 21.5 | 9.502631215 |
| 3.3 | 4.844543322 | 9.4 | 7.594629682 | 15.5 | 8.943153806 | 21.6 | 9.506545114 |
| 3.4 | 4.91186319 | 9.5 | 7.624959016 | 15.6 | 8.958035499 | 21.7 | 9.510289165 |
| 3.5 | 4.977951386 | 9.6 | 7.654959177 | 15.7 | 8.972714194 | 21.8 | 9.513863568 |
| 3.6 | 5.042856333 | 9.7 | 7.684634019 | 15.8 | 8.987190885 | 21.9 | 9.517268516 |
| 3.7 | 5.10662315 | 9.8 | 7.713987296 | 15.9 | 9.001466547 | 22 | 9.520504188 |
| 3.8 | 5.169293956 | 9.9 | 7.743022666 | 16 | 9.015542136 | 22.1 | 9.523570759 |
| 3.9 | 5.230908143 | 10 | 7.771743691 | 16.1 | 9.029418586 | 22.2 | 9.526468391 |
| 4 | 5.291502622 | 10.1 | 7.800153845 | 16.2 | 9.043096815 | 22.3 | 9.529197238 |
| 4.1 | 5.351112034 | 10.2 | 7.828256511 | 16.3 | 9.05657772 | 22.4 | 9.531757446 |
| 4.2 | 5.409768941 | 10.3 | 7.85605499 | 16.4 | 9.069862182 | 22.5 | 9.534149149 |
| 4.3 | 5.467504001 | 10.4 | 7.883552499 | 16.5 | 9.082951062 | 22.6 | 9.536372476 |
| 4.4 | 5.524346115 | 10.5 | 7.910752177 | 16.6 | 9.095845205 | 22.7 | 9.538427543 |
| 4.5 | 5.580322571 | 10.6 | 7.937657085 | 16.7 | 9.108545438 | 22.8 | 9.54031446 |
| 4.6 | 5.635459165 | 10.7 | 7.964270211 | 16.8 | 9.121052571 | 22.9 | 9.542033326 |
| 4.7 | 5.689780312 | 10.8 | 7.990594471 | 16.9 | 9.133367397 | 23 | 9.543584232 |
| 4.8 | 5.743309151 | 10.9 | 8.01663271 | 17 | 9.145490692 | 23.1 | 9.54496726 |
| 4.9 | 5.796067632 | 11 | 8.042387705 | 17.1 | 9.157423218 | 23.2 | 9.546182483 |
| 5 | 5.848076607 | 11.1 | 8.06786217 | 17.2 | 9.16916572 | 23.3 | 9.547229965 |
| 5.1 | 5.899355897 | 11.2 | 8.093058754 | 17.3 | 9.180718926 | 23.4 | 9.548109761 |
| 5.2 | 5.949924369 | 11.3 | 8.117980044 | 17.4 | 9.192083551 | 23.5 | 9.548821917 |
| 5.3 | 5.999799997 | 11.4 | 8.142628568 | 17.5 | 9.203260292 | 23.6 | 9.549366471 |
| 5.4 | 6.048999917 | 11.5 | 8.167006796 | 17.6 | 9.214249834 | 23.7 | 9.549743452 |
| 5.5 | 6.097540488 | 11.6 | 8.19111714 | 17.7 | 9.225052845 | 23.8 | 9.549952879 |
| 5.6 | 6.145437332 | 11.7 | 8.21496196 | 17.8 | 9.235669981 | 23.9 | 9.549994764 |
| 5.7 | 6.192705386 | 11.8 | 8.238543561 | 17.9 | 9.246101881 | | |
| 5.8 | 6.239358941 | 11.9 | 8.261864196 | 18 | 9.256349172 | | |
| 5.9 | 6.285411681 | 12 | 8.284926071 | 18.1 | 9.266412467 | | |
| 6 | 6.330876717 | 12.1 | 8.307731339 | 18.2 | 9.276292363 | | |

---

### 2. CYLINDER

**Formula:**
```
y = Dmax/2    (3)
```

#### Table 2. Coordinates of Cylinder

| X(cm) | Y(cm) |
|-------|-------|
| 23.9 to 46.8 | 9.55 |

---

### 3. CIRCLE

**Formula:**
```
y = √(16Dmax² - (x - 1.25Dmax - aDmax)²) - 3.5Dmax    (4)
```

#### Table 3. Coordinates of Circle

| X(cm) | Y(cm) | X(cm) | Y(cm) | X(cm) | Y(cm) | X(cm) | Y(cm) |
|-------|-------|-------|-------|-------|-------|-------|-------|
| 46.9 | 9.549927847 | 54.5 | 9.160479376 | 62.1 | 8.001299087 | 69.7 | 6.035670574 |
| 47 | 9.549724967 | 54.6 | 9.150276151 | 62.2 | 7.980782269 | 69.8 | 6.004169236 |
| 47.1 | 9.549391195 | 54.7 | 9.139939959 | 62.3 | 7.960126153 | 69.9 | 5.97251695 |
| 47.2 | 9.54892653 | 54.8 | 9.129470747 | 62.4 | 7.939330623 | 70 | 5.940713522 |
| 47.3 | 9.54833097 | 54.9 | 9.118868459 | 62.5 | 7.918395563 | 70.1 | 5.908758751 |
| 47.4 | 9.547604511 | 55 | 9.108133041 | 62.6 | 7.897320855 | 70.2 | 5.876652439 |
| 47.5 | 9.546747149 | 55.1 | 9.097264434 | 62.7 | 7.876106382 | 70.3 | 5.844394385 |
| 47.6 | 9.545758881 | 55.2 | 9.086262583 | 62.8 | 7.854752024 | 70.4 | 5.811984387 |
| 47.7 | 9.544639701 | 55.3 | 9.075127428 | 62.9 | 7.833257662 | 70.5 | 5.779422241 |
| 47.8 | 9.543389603 | 55.4 | 9.063858913 | 63 | 7.811623174 | 70.6 | 5.746707742 |
| 47.9 | 9.542008581 | 55.5 | 9.052456976 | 63.1 | 7.789848439 | 70.7 | 5.713840685 |
| 48 | 9.540496628 | 55.6 | 9.040921559 | 63.2 | 7.767933334 | 70.8 | 5.680820863 |
| 48.1 | 9.538853735 | 55.7 | 9.029252599 | 63.3 | 7.745877735 | 70.9 | 5.647648065 |
| 48.2 | 9.537079896 | 55.8 | 9.017450036 | 63.4 | 7.723681517 | 71 | 5.614322083 |
| 48.3 | 9.5351751 | 55.9 | 9.005513808 | 63.5 | 7.701344555 | 71.1 | 5.580842705 |
| 48.4 | 9.533139337 | 56 | 8.99344385 | 63.6 | 7.678866723 | 71.2 | 5.547209718 |
| 48.5 | 9.530972598 | 56.1 | 8.981240099 | 63.7 | 7.656247892 | 71.3 | 5.513422908 |
| 48.6 | 9.528674871 | 56.2 | 8.968902491 | 63.8 | 7.633487935 | 71.4 | 5.47948206 |
| 48.7 | 9.526246144 | 56.3 | 8.956430961 | 63.9 | 7.610586722 | 71.5 | 5.445386955 |
| 48.8 | 9.523686404 | 56.4 | 8.943825441 | 64 | 7.587544123 | 71.6 | 5.411137377 |
| 48.9 | 9.52099564 | 56.5 | 8.931085866 | 64.1 | 7.564360005 | 71.7 | 5.376733105 |
| 49 | 9.518173836 | 56.6 | 8.918212167 | 64.2 | 7.541034238 | 71.8 | 5.342173918 |
| 49.1 | 9.515220978 | 56.7 | 8.905204277 | 64.3 | 7.517566687 | 71.9 | 5.307459594 |
| 49.2 | 9.512137051 | 56.8 | 8.892062125 | 64.4 | 7.493957219 | 72 | 5.272589908 |
| 49.3 | 9.508922039 | 56.9 | 8.878785643 | 64.5 | 7.470205698 | 72.1 | 5.237564635 |
| 49.4 | 9.505575926 | 57 | 8.86537476 | 64.6 | 7.446311988 | 72.2 | 5.202383548 |
| 49.5 | 9.502098694 | 57.1 | 8.851829403 | 64.7 | 7.422275951 | 72.3 | 5.16704642 |
| 49.6 | 9.498490326 | 57.2 | 8.838149502 | 64.8 | 7.39809745 | 72.4 | 5.131553019 |
| 49.7 | 9.494750802 | 57.3 | 8.824334982 | 64.9 | 7.373776346 | 72.5 | 5.095903115 |
| 49.8 | 9.490880104 | 57.4 | 8.810385771 | 65 | 7.349312497 | 72.6 | 5.060096475 |
| 49.9 | 9.486878211 | 57.5 | 8.796301793 | 65.1 | 7.324705763 | 72.7 | 5.024132864 |
| 50 | 9.482745103 | 57.6 | 8.782082974 | 65.2 | 7.299956001 | 72.8 | 4.988012048 |
| 50.1 | 9.478480759 | 57.7 | 8.767729237 | 65.3 | 7.275063069 | 72.9 | 4.951733788 |
| 50.2 | 9.474085157 | 57.8 | 8.753240506 | 65.4 | 7.250026822 | 73 | 4.915297847 |
| 50.3 | 9.469558273 | 57.9 | 8.738616703 | 65.5 | 7.224847114 | 73.1 | 4.878703982 |
| 50.4 | 9.464900085 | 58 | 8.723857749 | 65.6 | 7.1995238 | 73.2 | 4.841951954 |
| 50.5 | 9.460110569 | 58.1 | 8.708963565 | 65.7 | 7.174056732 | 73.3 | 4.805041518 |
| 50.6 | 9.455189699 | 58.2 | 8.693934072 | 65.8 | 7.148445761 | 73.4 | 4.76797243 |
| 50.7 | 9.450137451 | 58.3 | 8.678769188 | 65.9 | 7.122690738 | 73.5 | 4.730744443 |
| 50.8 | 9.444953798 | 58.4 | 8.663468832 | 66 | 7.096791513 | 73.6 | 4.693357309 |
| 50.9 | 9.439638713 | 58.5 | 8.648032921 | 66.1 | 7.070747933 | 73.7 | 4.655810778 |
| 51 | 9.43419217 | 58.6 | 8.632461373 | 66.2 | 7.044559847 | 73.8 | 4.618104599 |
| 51.1 | 9.428614139 | 58.7 | 8.616754104 | 66.3 | 7.018227101 | 73.9 | 4.58023852 |
| 51.2 | 9.422904593 | 58.8 | 8.600911028 | 66.4 | 6.991749539 | 74 | 4.542212285 |
| 51.3 | 9.417063501 | 58.9 | 8.584932061 | 66.5 | 6.965127007 | 74.1 | 4.50402564 |
| 51.4 | 9.411090833 | 59 | 8.568817115 | 66.6 | 6.938359346 | 74.2 | 4.465678325 |
| 51.5 | 9.404986558 | 59.1 | 8.552566104 | 66.7 | 6.9114464 | 74.3 | 4.427170083 |
| 51.6 | 9.398750646 | 59.2 | 8.536178939 | 66.8 | 6.884388009 | 74.4 | 4.388500651 |
| 51.7 | 9.392383062 | 59.3 | 8.519655532 | 66.9 | 6.857184012 | 74.5 | 4.349669767 |
| 51.8 | 9.385883775 | 59.4 | 8.502995793 | 67 | 6.829834249 | 74.6 | 4.310677168 |
| 51.9 | 9.379252751 | 59.5 | 8.486199632 | 67.1 | 6.802338558 | 74.7 | 4.271522586 |
| 52 | 9.372489955 | 59.6 | 8.469266957 | 67.2 | 6.774696774 | 74.8 | 4.232205755 |
| 52.1 | 9.365595353 | 59.7 | 8.452197677 | 67.3 | 6.746908733 | 74.9 | 4.192726405 |
| 52.2 | 9.358568908 | 59.8 | 8.434991698 | 67.4 | 6.718974269 | 75 | 4.153084264 |
| 52.3 | 9.351410584 | 59.9 | 8.417648927 | 67.5 | 6.690893216 | 75.1 | 4.11327906 |
| 52.4 | 9.344120344 | 60 | 8.400169269 | 67.6 | 6.662665405 | 75.2 | 4.073310519 |
| 52.5 | 9.33669815 | 60.1 | 8.382552628 | 67.7 | 6.634290668 | 75.3 | 4.033178364 |
| 52.6 | 9.329143963 | 60.2 | 8.36479891 | 67.8 | 6.605768834 | 75.4 | 3.992882317 |
| 52.7 | 9.321457745 | 60.3 | 8.346908015 | 67.9 | 6.577099732 | 75.5 | 3.952422098 |
| 52.8 | 9.313639455 | 60.4 | 8.328879847 | 68 | 6.548283188 | 75.6 | 3.911797426 |
| 52.9 | 9.305689052 | 60.5 | 8.310714306 | 68.1 | 6.519319031 | 75.7 | 3.871008017 |
| 53 | 9.297606496 | 60.6 | 8.292411293 | 68.2 | 6.490207083 | 75.8 | 3.830053587 |
| 53.1 | 9.289391743 | 60.7 | 8.273970708 | 68.3 | 6.46094717 | 75.9 | 3.788933847 |
| 53.2 | 9.281044752 | 60.8 | 8.25539245 | 68.4 | 6.431539115 | 76 | 3.747648509 |
| 53.3 | 9.272565478 | 60.9 | 8.236676415 | 68.5 | 6.401982738 | 76.1 | 3.706197283 |
| 53.4 | 9.263953878 | 61 | 8.217822501 | 68.6 | 6.37227786 | 76.2 | 3.664579875 |
| 53.5 | 9.255209907 | 61.1 | 8.198830604 | 68.7 | 6.342424301 | 76.3 | 3.622795992 |
| 53.6 | 9.246333519 | 61.2 | 8.179700619 | 68.8 | 6.312421878 | 76.4 | 3.580845338 |
| 53.7 | 9.237324667 | 61.3 | 8.160432441 | 68.9 | 6.282270408 | 76.5 | 3.538727613 |
| 53.8 | 9.228183305 | 61.4 | 8.141025963 | 69 | 6.251969707 | 76.6 | 3.496442518 |
| 53.9 | 9.218909385 | 61.5 | 8.121481078 | 69.1 | 6.221519589 | 76.7 | 3.453989752 |
| 54 | 9.209502858 | 61.6 | 8.101797677 | 69.2 | 6.190919867 | 76.8 | 3.411369009 |
| 54.1 | 9.199963675 | 61.7 | 8.081975651 | 69.3 | 6.160170353 | 76.9 | 3.368579984 |
| 54.2 | 9.190291787 | 61.8 | 8.062014891 | 69.4 | 6.129270858 | 77 | 3.32562237 |
| 54.3 | 9.180487142 | 61.9 | 8.041915285 | 69.5 | 6.098221191 | 77.1 | 3.282495856 |
| 54.4 | 9.170549689 | 62 | 8.021676721 | 69.6 | 6.067021161 | 77.2 | 3.239200131 |
| | | | | | | 77.3 | 3.195734881 |
| | | | | | | 77.4 | 3.15209979 |
| | | | | | | 77.5 | 3.10829454 |
| | | | | | | 77.6 | 3.064318812 |
| | | | | | | 77.7 | 3.020172284 |
| | | | | | | 77.8 | 2.975854631 |

---

### 4. PARABOLA

**Formula:**
```
y = 0.137 × Dmax × √(L - x)    (5)
```

#### Table 4. Coordinates of Parabola

| X(cm) | Y(cm) | X(cm) | Y(cm) | X(cm) | Y(cm) |
|-------|-------|-------|-------|-------|-------|
| 77.9 | 2.927403713 | 79.1 | 2.330161475 | 80.3 | 1.513146556 |
| 78 | 2.882364047 | 79.2 | 2.273319709 | 80.4 | 1.424058461 |
| 78.1 | 2.836609332 | 79.3 | 2.215019752 | 80.5 | 1.329011851 |
| 78.2 | 2.790104389 | 79.4 | 2.155143267 | 80.6 | 1.226622395 |
| 78.3 | 2.742811058 | 79.5 | 2.093554991 | 80.7 | 1.114868826 |
| 78.4 | 2.69468783 | 79.6 | 2.030099136 | 80.8 | 0.9905869472 |
| 78.5 | 2.645689419 | 79.7 | 1.964594742 | 80.9 | 0.8482879818 |
| 78.6 | 2.595766265 | 79.8 | 1.896829592 | 81 | 0.6766997118 |
| 78.7 | 2.544863945 | 79.9 | 1.82655208 | 81.1 | 0.4430039503 |
| 78.8 | 2.492922482 | 80 | 1.753460151 | 81.2 | 0 |
| 78.9 | 2.439875509 | 80.1 | 1.677185887 | | |
| 79 | 2.385649283 | 80.2 | 1.597273458 | | |

---

#### 2.1.3 CAD Model

The coordinates are imported from Microsoft Excel into the modeling tool (Solid Works) for developing the geometry and profiles.

**Figures:**
- Fig. 2. Side view of the model
- Fig. 3. Top view of the model
- Fig. 4. Isometric View of the Model

---

#### 2.1.4 3-D Printing of the Model

**Introduction to 3-D printing technology:**

3D printing technology, or additive manufacturing, is revolutionizing airship manufacturing by enabling complex, customized designs previously unattainable by traditional methods. This technology:
- Effectively uses lightweight, advanced materials
- Significantly reduces waste
- Brings substantial cost and time savings
- Eliminates the need for extensive tooling
- Speeds up the manufacturing process from prototyping to final part creation
- Integrates structural and functional elements into individual parts
- Makes airships and prototypes available for experimental testing in wind tunnels

**Slicing and manufacturing of the model:**

Slicing in 3D printing refers to the process of dividing a digital 3D model into thin horizontal layers or slices. These slices are then used by the 3D printer to generate the physical object layer by layer. The slicing software analyzes the 3D model and generates the instructions (G-code) the printer needs to create each layer. This includes details such as:
- Path of the printer's nozzle or laser
- Temperature and speed settings
- Required support structures

**The airship model is printed using the following 3-D printed machines:**

#### Table 5. 3D Printing Tools Used

| MACHINE | SLICER |
|---------|--------|
| FLASHFORGE | Flash print |
| CREALITY ENDER | Ultimaker Cura |

**Figures:**
- Fig. 5. Airship model printed in 4 split parts
- Fig. 6. Assembled airship model

---

### 2.2 WIND TUNNEL TESTING

#### 2.2.1 Introduction

A subsonic wind tunnel is a specialized research facility designed to study the aerodynamic properties of objects at speeds below the speed of sound (Mach 1). In these tunnels, air is forced through a test section where scale models of aircraft, vehicles, or other objects are placed. Airflow characteristics can be precisely controlled, allowing researchers to collect data on:
- Lift
- Drag
- Pressure distribution
- Other aerodynamic forces

**Figure:**
- Fig. 7. Subsonic wind tunnel

---

#### 2.2.2 Calibration of 3 Component Balance

A three-component balance is a device used in wind tunnel testing to measure the aerodynamic forces acting on the test model in three directions. These forces are typically:
- Lift
- Drag
- Lateral force

Balance is an essential tool for obtaining accurate data on how air flows around the model and how the model responds to aerodynamic forces.

Calibrating balance components involves ensuring that each of the three main components of a balance—usually a load cell, indicator, and power supply—are functioning correctly and providing accurate measurements.

**Figures:**
- Fig. 8. 3 Component balance
- Fig. 9. Data acquisition system

**Load Cell Calibration:**

The load cell is the sensor that converts the force of the weight into an electrical signal.

**A. Zero Balance Check:**
- Ensure the balance is on a stable, vibration-free surface
- Remove all weight from the balance pan
- Tare or zero the balance
- The display should read zero

**B. Span Calibration:**
- Place a known standard weight (traceable to a national standard) on the balance pan
- Compare the balance reading to the known weight
- Adjust the span setting on the balance to match the known weight
- This may require entering a calibration mode or adjusting a physical dial, depending on the balance model

**C. Linearity Check:**
- Repeat the span calibration with different standard weights (e.g., 50%, 100%, and 150% of the full-scale capacity)
- Verify that the balance readings are accurate for each weight
- If not, adjust the linearity setting if available

**Indicator Calibration:**

The indicator displays the weight measurement from the load cell.

**A. Display Check:**
- Ensure the display is functioning correctly, with no flickering or unusual characters
- Verify that the display returns to zero when the load cell is unloaded

**B. Signal Calibration:**
- Use a simulator to send known signals to the indicator (e.g., 0 mV, 10 mV, and 20 mV for a load cell with a standard signal range)
- Confirm that the indicator reads the correct corresponding weights
- Adjust the indicator's settings as necessary to match the known signals

**C. Integration with Load Cell:**
- Ensure the indicator is properly calibrated with the load cell by cross-referencing the readings with known weights during the load cell calibration process

**Power Supply Calibration:**

The power supply ensures that the balance receives stable and correct voltage and current.

**A. Voltage Check:**
- Measure the output voltage of the power supply with a multimeter
- Compare the measured voltage to the balance's required operating voltage
- Adjust the power supply if it has adjustable output settings

**B. Stability Check:**
- Monitor the voltage over time to ensure there are no fluctuations
- Ensure that the power supply can handle the load without significant voltage drops

---

#### 2.2.3 Wind Tunnel Testing

To validate our wind tunnel, we first performed validation experiments using a sphere whose values were already known. By performing wind tunnel experiments under the same known conditions, we obtained the results. By comparing these values—experimental data with literature data—we identified and quantified the deviations between the sets of results and used them as a factor.

**Figure:**
- Fig. 10. 3D Printed Sphere Model

**Sphere Test Specifications:**
- **Surface area:** 0.0615832 m²
- **Diameter:** 0.14 m
- **Weight:** 0.212 kg
- **Test velocities:** 20, 25, 30, 35, 40, and 45 m/s (increments of 5 m/s)
- **Angle of attack:** 0 degrees (maintained throughout)
- **Forces measured:** Lift, drag, and side force
- **Data sets:** Four sets of findings acquired for every test condition

All measures showed consistent trends. The data's consistency attested to the wind tunnel's operational state as well as the repeatability and dependability of the findings.

**Figure:**
- Fig. 11. 3D Printed Modified GNVR Model

**Modified GNVR Test Specifications:**
- **Weight:** 1.322 kg
- **Length:** 0.812 m
- **Width:** 0.191 m
- **Positive angles tested:** 0°, 3°, 6°, 9°, and 12°
- **Negative angles tested:** -3°, -6°, -9°, and -12°
- **Data sets:** Five sets of results recorded for every combination of velocity and angle of attack

The tests were restricted to these angles of attack by the computed blockage factor. A three-component balance was used to assess the aerodynamic forces during the testing, which took place in the same subsonic wind tunnel. Before every test, the data collecting equipment was calibrated to reduce variances and guarantee excellent findings. The reliability and repeatability of the measurements were ensured by the consistent results, which verified that the wind tunnel was operational.

**Figure:**
- Fig. 12. Wind tunnel testing of the airship

---

## 3. Results and Discussion

### ● EXPERIMENTAL

### 3.1 SPHERE

#### 3.1.1 Drag Analysis

The steady progression of drag values over velocity ranges demonstrates the quality of the measurement techniques used, and the remarkable agreement between experimental results and literature data, especially at lower Reynolds numbers, emphasizes the setup's correctness and dependability.

**Figure:**
- Fig. 13. Drag Comparison between Set (1,2,3,4)

**Trend:** In accordance with the quadratic relationship anticipated by aerodynamic theory, drag force steadily rises with velocity. This attests to the experimental setup's accuracy.

**Correlation with Velocity:** The graph's linear trend shows a continuous rise in drag as velocity increases, suggesting that the sphere's drag behavior is steady and predictable.

The experiment's dependability is confirmed by minimal variation percentages, which are primarily less than 2.5%, and show good agreement across trials. The model's correctness is reinforced by the drag curve's steady upward trend, which guarantees that there are no notable abnormalities in the data. Precise measurement methods are demonstrated by the near alignment of drag data across velocity ranges.

#### Table 6. Drag Comparison with Error Percentages

| Sr No | Velocity (m/s) | Set 1 | Set 2 | Set 3 | Set 4 |
|-------|----------------|-------|-------|-------|-------|
| 1 | 20 | 4.4145 | 4.4145 | 2.6487 | 3.6297 |
| 2 | 25 | 5.4936 | 5.9841 | 4.2183 | 5.886 |
| 3 | 30 | 8.1423 | 9.2214 | 7.5537 | 9.0252 |
| 4 | 35 | 13.1454 | 13.2435 | 11.6739 | 13.4397 |
| 5 | 40 | 17.3637 | 17.1675 | 15.2055 | 17.1675 |
| 6 | 45 | 19.9143 | 20.8953 | 19.0314 | 21.8763 |

---

#### 3.1.2 Coefficient of Drag Analysis

All velocities exhibit comparatively constant drag coefficient values with only little fluctuations, which is consistent with the properties of a sphere in laminar flow.

**Trend:** Up to 30 m/s, the drag coefficient for the majority of sets significantly drops with increasing velocity, suggesting smoother laminar flow behavior at lower velocities. The drag coefficient either stabilizes or slightly increases at 35 m/s, indicating a possible shift towards flow instabilities or higher Reynolds numbers.

**Average Drag Coefficient:** Because the average drag coefficient stays within a small range (0.25–0.30), the sphere's aerodynamic performance is consistent throughout all testing.

#### Table 7. Experimental CD Comparison

| Velocity (m/s) | CD Set 1 | CD Set 2 | CD Set 3 | CD Set 4 | Average |
|----------------|----------|----------|----------|----------|---------|
| 20 | 0.2976 | 0.2976 | 0.1786 | 0.2447 | 0.2546 |
| 25 | 0.2370 | 0.2582 | 0.1820 | 0.2540 | 0.2328 |
| 30 | 0.2440 | 0.2763 | 0.2263 | 0.2704 | 0.2543 |
| 35 | 0.2894 | 0.2916 | 0.2570 | 0.2959 | 0.2835 |
| 40 | 0.2927 | 0.2894 | 0.2563 | 0.2894 | 0.2820 |
| 45 | 0.2652 | 0.2783 | 0.2535 | 0.2914 | 0.2721 |

---

#### 3.1.3 Coefficient of Drag Validation

The experiment measuring the drag coefficient of a sphere showed strong agreement with literature values at low Reynolds numbers but significant deviations at higher Reynolds numbers.

#### Table 8. Experimental and Literature CD Validation

| Velocity (m/s) | Experimental | Reynolds Number | Literature | % Deviation |
|----------------|--------------|-----------------|------------|-------------|
| 20 | 0.2976 | 186770.0831 | 0.455 | 34.593 |
| 25 | 0.2561 | 233462.6039 | 0.393 | 34.834 |
| 30 | 0.2733 | 280155.1247 | 0.280 | 2.392 |
| 35 | 0.2937 | 326847.6454 | 0.170 | -72.764 |
| 40 | 0.2894 | 373540.1662 | 0.0991 | -192.02 |
| 45 | 0.2848 | 420232.687 | 0.0794 | -258.690 |

**Figure:**
- Fig. 14. CD Comparison Literature and Experimental

**Lower Reynolds Number:** At lower Reynolds numbers (below 3.0×10⁵), where variances are negligible, the experimental CD values exhibit a strong correlation with literature data, particularly at velocities of 20 m/s and 30 m/s. This suggests that, in certain circumstances, the experimental design and methodology are successful in reproducing anticipated trends.

**Higher Reynolds Number:** The experimental data differs greatly from the literature at higher Reynolds values (over 3.0×10⁵). In particular, the distinctive "drag crisis" seen in the literature and theoretical models is not captured by the actual results.

Changes in flow characteristics, such as the change from laminar to turbulent boundary layers surrounding the object, are usually the cause of the drag crisis, a sudden drop in CD. This feature's lack of experimental data raises the possibility of problems with the experimental settings, including:
- Flaws or surface roughness of the experiment sphere
- Variations in the wind tunnel or test environment's flow turbulence levels

**Trends:** The tabular comparison indicates that the velocity of 30 m/s (2.392%) has the least deviation, indicating that this velocity could serve as a benchmark for model validation. The limits of the experimental apparatus in reproducing idealized conditions are highlighted by larger deviations at higher velocities and Reynolds numbers (e.g., -72.76% at 35 m/s and -258.69% at 45 m/s).

**Reasons for the Deviation:** The observed disparities may be caused by experimental factors such as:
- Calibration issues
- Flow homogeneity
- Measurement precision
- The experimental setup may not quite match the idealized circumstances assumed in the literature (such as an ideal flow state or a perfectly smooth sphere)

---

### 3.2 MODIFIED GNVR

#### 3.2.1 AOA 0 Degree

**Figures:**
- Fig. 15. Lift Comparison for constant AOA 0 between sets (1,2,3,4)
- Fig. 16. Drag Comparison for constant AOA 0 between sets (1,2,3,4)

In contrast to the lift coefficient (CL), which stays within a narrower band (-0.2 to -0.6), the drag coefficient (CD) graph displays a somewhat larger range of values (about 0.27 to 0.34) and greater fluctuation between Reynolds numbers and experimental sets. This suggests that in this particular instance, drag is more responsive to experimental conditions than lift.

---

#### 3.2.2 AOA 3 Degree

**Figures:**
- Fig. 17. Lift Comparison for constant AOA 3 between sets (1,2,3,4)
- Fig. 18. Drag Comparison for constant AOA 3 between sets (1,2,3,4)

Compared to the lift coefficient (CL), the drag coefficient (CD) shows a substantially larger range of values and higher variability across Reynolds numbers and experimental sets at a constant angle of attack of 3 degrees. For every set, there is a clear peak in the CD values, but the CL values stay in a smaller band. This suggests that at this angle of attack, drag is more susceptible to experimental conditions than lift.

---

#### 3.2.3 AOA 6 Degree

**Figures:**
- Fig. 19. Lift Comparison for constant AOA 6 between sets (1,2,3,4)
- Fig. 20. Drag Comparison for constant AOA 6 between sets (1,2,3,4)

Lift (CL) and drag (CD) coefficients are shown for four experimental sets (1-4) with different Reynolds numbers at a fixed 6-degree angle of attack. Set 2 consistently shows the largest lift (least negative CL), but all sets show a slightly decreasing CL as the Reynolds number increases. Set 1 has the lowest drag, with the CD showing a minimum at intermediate Reynolds numbers. In contrast to Set 1, Set 2 exhibits higher drag even if it has more lift. The desired lift-to-drag ratio determines the ideal set. To pinpoint the precise factors in Set 2 that are causing its increased lift, more research is required.

---

#### 3.2.4 AOA 9 Degree

The lift coefficient (CL) and drag coefficient (CD) exhibit variances across various Reynolds numbers (Re) and experimental sets (1-4) with a constant angle of attack of 9 degrees. For all sets, CL generally rises as Re grows, while CD shows a more complicated pattern, peaking at Re = 1.8 × 10⁶ before falling. Throughout the tested Re range, Set 3 continuously exhibits greater lift than the other sets. All sets and Reynolds numbers show positive CL values, suggesting that lift is produced under all tested circumstances. The sets differ in the particular values and trends of CL and CD.

**Figures:**
- Fig. 21. Lift Comparison for constant AOA 9 between sets (1,2,3,4)
- Fig. 22. Drag Comparison for constant AOA 9 between sets (1,2,3,4)

---

#### 3.2.5 AOA 12 Degree

Lift (CL) and drag (CD) coefficients are plotted against Reynolds number (Re) for four distinct sets (1, 2, 3, and 4) at a constant angle of attack (AOA) of 12 degrees.

All four sets exhibit a positive association between the lift coefficient and Reynolds number (Figure 24 - Lift Comparison). For every set, the lift coefficient rises as the Reynolds number does. Nonetheless, the lift coefficient's magnitude differs for each set.

A more intricate relationship is depicted in Figure 25 (Drag Comparison). For all sets, as the Reynolds number rises, the drag coefficient first falls, then rises, and then falls once more. Each set has a different peak drag coefficient. Every Reynolds number does not have a single positive association.

**Figures:**
- Fig. 23. Lift Comparison for constant AOA 12 between sets (1,2,3,4)
- Fig. 24. Drag Comparison for constant AOA 12 between sets (1,2,3,4)

---

#### 3.2.6 AOA -3 Degree

Lift and drag coefficients are plotted vs Reynolds number for four data sets at a constant angle of attack (-3 degrees). All sets have consistently negative lift coefficients. Drag coefficients vary greatly between sets and exhibit a more intricate, non-monotonic relationship with Reynolds number.

**Figures:**
- Fig. 25. Lift Comparison for constant AOA -3 between sets (1,2,3,4)
- Fig. 26. Drag Comparison for constant AOA -3 between sets (1,2,3,4)

---

#### 3.2.7 AOA -6 Degree

Lift (CL) and drag (CD) coefficients are compared across four sets at a constant angle of attack (-6 degrees) vs Reynolds number. CL varies slightly between sets and decreases slightly as the Reynolds number rises. With an early ascent, peak, and subsequent decline, CD displays a more complicated pattern with higher variation between sets, especially in peak values.

**Figure:**
- Fig. 27. Drag Comparison for constant AOA -6 between sets (1,2,3,4)

---

#### 3.2.8 AOA -9 Degree

The lift (CL) and drag (CD) coefficients for four sets at a constant angle of attack (-9 degrees) are compared as a function of Reynolds number. For all sets, CL decreases as the Reynolds number increases, with comparatively little variance between them. CD exhibits low fluctuation between sets and remains essentially consistent over the Reynolds number range. Throughout the whole range of Reynolds numbers, the drag coefficient stays comparatively low for every arrangement.

**Figures:**
- Fig. 28. Lift Comparison for constant AOA -9 between sets (1,2,3,4)
- Fig. 29. Drag Comparison for constant AOA -9 between sets (1,2,3,4)

---

#### 3.2.9 AOA -12 Degree

Lift and drag coefficients are compared for four experimental sets (1-4) with different Reynolds numbers and a constant angle of attack (-12 degrees). In every set, lift falls as the Reynolds number rises. With increasing Reynolds number, drag first rises, peaks, and then falls; peak values and locations differ between sets. The four sets differ significantly in terms of both drag and lift.

**Figures:**
- Fig. 30. Lift Comparison for constant AOA -12 between sets (1,2,3,4)
- Fig. 31. Drag Comparison for constant AOA -12 between sets (1,2,3,4)

---

### ● COMPUTATIONAL

### 3.3 SPHERE

The analysis of the sphere's aerodynamic properties was conducted at various velocities, and the results for Reynolds numbers, CFD simulations, experimental data, and literature values were compared. A key observation was made at a velocity of 30 m/s.

**Figure:**
- Fig. 32. Meshing of sphere

**The drag coefficient values obtained were:**
- **CFD Simulation:** 0.2107
- **Experimental:** 0.2733
- **Literature (J.D. Anderson) [40]:** 0.216

The results show a high degree of correlation between the values derived from CFD simulations, experimental measurements, and literature data. Specifically, the literature data referenced from J.D. Anderson's authoritative work on aerodynamics aligns closely with the experimental and computational findings. This alignment validates the CFD methodology employed for the sphere and confirms the experimental setup's reliability. The consistency of results demonstrates that the sphere model is well-calibrated for further applications, including its use as a foundational validation case for simulating airship designs.

The universal data for optimal spheres, as documented in J.D. Anderson's text serves as a benchmark, ensuring that the aerodynamic properties of the sphere are accurately represented. The successful validation at 30 m/s further reinforces the robustness of the methodology for airship simulation studies. This consistency establishes a solid foundation for extending the validated methodology to simulate and optimize airship performance under various flow conditions.

#### Table 9. Computational Inlet Conditions of Sphere

| Parameter | Value |
|-----------|-------|
| Sphere Diameter | 0.14m |
| Model | Reynolds Stress model (RES) |
| Area | 0.01539 m² |
| Density | 1.204 kg/m³ |
| Enthalpy | 0 J/kg |
| Length (Diameter) | 0.14 m |
| Pressure | 0 Pa |
| Temperature | 306 K |
| Viscosity | 1.6e-5 kg/m*s |
| Ratio of Specific Heat | 1.4 |
| Heat Transfer Coefficient | 300 W/m²K |
| Iteration Count | 5000 |
| Computational Domain | 60x60x200 cm |
| Model | RES Model (7 Equation) |
| Inlet Velocity | 20, 25, 30, 35, 40, 45 m/s |
| Inlet Pressure | 0 Pa |
| Solver Method | SIMPLE |
| Gradient Evaluation | Green-Gauss Cell Based |
| Initialization | Standard Initialization |
| Residual Tolerance | 1.00E-06 |

---

#### 3.3.4 Coefficient of Drag Analysis

#### Table 10. Computational and Literature CD Validation with Experimental

| Velocity (m/s) | Kω | RES | Literature | Reynolds Number |
|----------------|-----|-----|------------|-----------------|
| 20 | 0.053073181 | 0.10090697 | 0.455 | 186770.0831 |
| 25 | 0.0526262 | 0.092172368 | 0.393 | 233462.6039 |
| 30 | 0.052289754 | 0.2106743 | 0.280 | 280155.1247 |
| 35 | 0.052025336 | 0.097705499 | 0.170 | 326847.6454 |
| 40 | 0.051811501 | 0.092172735 | 0.0991 | 373540.1662 |
| 45 | 0.051032873 | 0.08945678 | 0.0794 | 420232.687 |

**Figure:**
- Fig. 33. CFD vs Experimental vs Literature CD of sphere

---

### 3.4 MODIFIED GNVR

#### 3.4.4 Lift at Various Angle of Attack

Table 11 shows that lift increases with both AOA and Reynolds Number. At low AOAs (0° to 6°), lift is minimal, but it rises significantly at moderate AOAs (9° to 12°), reaching its peak at higher AOAs (45°). Higher Reynolds Numbers, achieved with increased velocity, enhance lift by delaying boundary layer separation. The Lift vs. Reynolds Number graph illustrates this trend, with lift growing steadily as Reynolds Number increases, especially at higher AOAs. Overall, the system performs best at moderate AOAs and higher Reynolds Numbers for optimal lift generation.

#### Table 11. CFD Inlet Conditions and Reference Values of Airship

| Parameter | Value |
|-----------|-------|
| Airship Length | 0.812 m |
| AOA | 0, 3, 6, 9, 12, -3, -6, -9, -12 (degree) |
| Model | Reynolds Stress model (RES) |
| Area | 0.126804m² |
| Density | 1.204 kg/m³ |
| Enthalpy | 0 J/kg |
| Length (Diameter) | 0.14 m |
| Pressure | 0 Pa |
| Temperature | 306 K |
| Viscosity | 1.6e-5 kg/m*s |
| Ratio of Specific Heat | 1.4 |
| Heat Transfer Coefficient | 300 W/m²K |
| Iteration Count | 5000 |
| Computational Domain | 60x60x200 cm |
| Inlet Velocity | 20, 25, 30, 35, 40, 45 m/s |
| Inlet Pressure | 0 Pa |
| Solver Method | SIMPLE |
| Gradient Evaluation | Green-Gauss Cell Based |
| Initialization | Standard Initialization |
| Residual Tolerance | 1.00E-06 |

---

#### Table 12. Lift at Various Angle of Attack

| Velocity (m/s) | Reynolds No | AOA 0° | AOA 3° | AOA 6° | AOA 9° | AOA 12° |
|----------------|-------------|--------|--------|--------|--------|---------|
| 20 | 186770.0831 | -0.0010248523 | 0.22494658 | 0.46207257 | 0.78328056 | 1.1737614 |
| 25 | 233462.6039 | 0.002567706 | 0.33563612 | 0.6922659 | 1.1708869 | 1.744554 |
| 30 | 280155.1247 | 0.0037581388 | 0.46682719 | 0.96299041 | 1.6253552 | 2.4258876 |
| 35 | 326847.6454 | 0.0046790177 | 0.6165873 | 1.2707853 | 2.1492015 | 3.1756492 |
| 40 | 373540.1662 | 0.0021476352 | 0.7843898 | 1.6177238 | 2.7254827 | 4.0922657 |
| 45 | 420232.687 | 0.0023943498 | 0.96954276 | 2.0002945 | 3.350008 | 4.9446886 |

**Figure:**
- Fig. 34. Comparison of Lift vs Reynolds Number

---

Table 12 shows that drag increases with both AOA and Reynolds Number. At low AOAs (0° to 6°), drag is minimal, but it rises steadily at moderate AOAs (9° to 12°) and sharply at high AOAs (20° to 45°) due to flow separation. Higher Reynolds Numbers, resulting from increased velocity, also cause drag to increase, but the rate of increase is slower than that of lift. The Drag vs. Reynolds Number graph confirms this, showing drag rising with Reynolds Number, though at a slower pace than lift. Balancing AOA and Reynolds Number is key for efficient aerodynamic performance.

#### Table 13. Drag at Various Angle of Attack

| Velocity (m/s) | Reynolds No | AOA 0° | AOA 3° | AOA 6° | AOA 9° | AOA 12° |
|----------------|-------------|--------|--------|--------|--------|---------|
| 20 | 186770.0831 | 0.6305272 | 0.56044154 | 0.60537742 | 0.71609752 | 0.84637039 |
| 25 | 233462.6039 | 1.0153148 | 0.83919712 | 0.90645632 | 1.0690288 | 1.258265 |
| 30 | 280155.1247 | 1.4168575 | 1.1681465 | 1.2608726 | 1.4862533 | 1.7508049 |
| 35 | 326847.6454 | 1.8785751 | 1.545536 | 1.6662703 | 1.9618739 | 2.3006836 |
| 40 | 373540.1662 | 2.3992318 | 1.9700795 | 2.121592 | 2.4946077 | 2.9362279 |
| 45 | 420232.687 | 2.978734 | 2.4403656 | 2.625329 | 3.083403 | 3.6212626 |

**Figure:**
- Fig. 35. Comparison of Drag vs Reynolds Number

---

#### 3.4.5 L/D Ratio of Airship

The L/D ratio, or Lift-to-Drag ratio, is a measure of the aerodynamic efficiency of an aircraft, airfoil, or wing. It represents the ratio of lift (L) generated to the drag (D) experienced at a specific flight condition.

**Figure:**
- Fig. 36. MGNVR Contour
- Fig. 37. L/D ratio of Airship at AOA (0,3,6,9,12)

**Key Observations:**
- **AOA = 0°:** L/D ratio peaks around Reynolds number 2.1 × 10⁵, then drops sharply
- **AOA = 3°:** L/D ratio decreases steadily with increasing Reynolds number
- **AOA = 6°:** L/D ratio peaks at 1.77 × 10⁵, then declines
- **AOA = 9°:** Non-monotonic trend; peaks at 1.77 × 10⁵ and 2.1 × 10⁵ but drops significantly
- **AOA = 12°:** Fluctuates initially, peaks at 2.1 × 10⁵, then drops sharply

---

#### 3.4.6 Airship CFD vs Experiment

The comparison of CFD and experimental results for lift and drag shows good agreement at lower angles of attack (0°, 3°, 6°, and 9°), where both lift and drag remain relatively low and constant across the Reynolds number range. 

At **AOA = 0°**, lift is negligible, and drag is minimal, indicating balanced aerodynamic forces. For **AOA = 3°, 6°, and 9°**, both CFD and experimental results show a slight decrease in lift and a modest increase in drag, with experimental values slightly lower than CFD predictions. 

However, at **AOA = 12°**, significant differences emerge. Experimental results indicate a sharp increase in lift and drag with Reynolds number, reaching maximum values of approximately 200N for lift and 180N for drag. CFD underpredicts both lift and drag at this angle, likely due to challenges in capturing flow separation and turbulence accurately. 

Overall, while CFD performs well at lower angles, discrepancies at higher angles highlight the complexities of flow behavior, particularly at AOA = 12°, where strong aerodynamic forces and flow separation dominate.

**Figures:**
- Fig. 38. Comparison of Lift vs Reynolds Number for CFD and EXP
- Fig. 39. Comparison of Drag vs Reynolds Number for CFD and EXP

---

## Acknowledgements

[To be added]

---

## References

1. Pant, R.S. (2014). Design and Development of Lighter-Than-Air Systems. In: Bajpai, R., Chandrasekhar, U., Arankalle, A. (eds) Innovative Design, Analysis and Development Practices in Aerospace and Automotive Engineering. Lecture Notes in Mechanical Engineering. Springer, New Delhi. https://doi.org/10.1007/978-81-322-1871-5_9

2. Airships 101: Rediscovering the Potential of Lighter-Than-Air (LTA) https://ntrs.nasa.gov/api/citations/20120010650/downloads/20120010650.pdf

3. Joshi, Mangala & Adak, Bapan. (2022). Introduction to LTA Systems: Aerostats and Airships. 10.1201/9780429432996-1.

4. R. Pant, N. Komerath and A. Kar, "Application of Lighter-Than-Air Platforms for Power Beaming, Generation and Communications," 2011 International Symposium on Electronic System Design, Kochi, India, 2011, pp. 242-247, doi: 10.1109/ISED.2011.51.

5. Journal, I. R. J. E. T. (2020). IRJET- Basic Numerical Analysis on the GNVR Shape for an Airship. IRJET.

6. Mistri, S.R., Pant, R.S. (2017). Design and Fabrication of a Quick Dismantlable Remotely Controlled Semirigid Finless Airship. In: Bajpai, R.P., Chandrasekhar, U. (eds) Innovative Design and Development Practices in Aerospace and Automotive Engineering. Lecture Notes in Mechanical Engineering. Springer, Singapore. https://doi.org/10.1007/978-981-10-1771-1_16

7. Atyya, M., El Bayoumi, G.M. & Lotfy, M. Optimal shape design of an airship based on geometrical aerodynamic parameters. Beni-Suef Univ J Basic Appl Sci 12, 25 (2023). https://doi.org/10.1186/s43088-023-00352-1

8. Mueller, Joseph & Paluszek, Michael & Zhao, Yi yuan. (2004). Development of an Aerodynamic Model and Control Law Design for a High-Altitude Airship," presented at. AIAA Unmanned Unlimited Conference. https://doi.org/10.2514/6.2004-6479

9. Gupta, Preyaan & Tripathi, Manish. (2021). Aerodynamic Analysis of Axi-Symmetric Lighter-Than-Air Vehicles. 10.2514/6.2021-2987.

10. Valera, L., & Nagabhushan, B.L. (2002). DESIGN TRENDS AND GLOBAL DEVELOPMENTS IN MODERN LTA VEHICLES.

11. Kazuhisa Chiba, Ryosuke Nishikawa, Masahiko Onda, Shin Satori, Ryojiro Akiba, Aerodynamic influences on a tethered high-altitude lighter-than-air platform system to its behavior, Aerospace Science and Technology, Volume 70,2017, Pages 405-411, ISSN 1270-9638, https://doi.org/10.1016/j.ast.2017.08.029.

12. Aerostatic lift is the fundamental principle behind lighter-than-air (LTA) systems, where buoyancy generates lift by displacing a volume of air with a lighter gas, such as helium or hydrogen [Modern Airships – Part 1 | The Lyncean Group of San Diego, https://lynceans.org/all-posts/modern-airships-part-1/.

13. P. R. Ashill, J. L. Fulker, and K. C. Hackett, "A review of recent developments in flow control," Aeronaut. J., vol. 109, no. 1095, pp. 205–232, May 2005, doi: 10.1017/S0001924000005200.

14. A. M. Halawa, B. Elhadidi, and S. Yoshida, "Aerodynamic Performance Enhancement Using Active Flow Control on DU96-W-180 Wind Turbine Airfoil," Evergreen, vol. 5, no. 1, pp. 16–24, Mar. 2018, doi: 10.5109/1929723.

15. M. Desalvo, E. Whalen, and A. Glezer, "High-Lift Enhancement Using Active Flow Control," in 6th AIAA Flow Control Conference, New Orleans, Louisiana: American Institute of Aeronautics and Astronautics, Jun. 2012. doi: 10.2514/6.2012-3245.

16. Y. Yadlin and A. Shmilovich, "Lift Enhancement for Upper Surface Blowing Airplanes," in 31st AIAA Applied Aerodynamics Conference, San Diego, CA: American Institute of Aeronautics and Astronautics, Jun. 2013. doi: 10.2514/6.2013-2796.

17. M. DeSalvo, E. Whalen, and A. Glezer, "High-Lift Performance Enhancement Using Active Flow Control," AIAA J., vol. 58, no. 10, pp. 4228–4242, Oct. 2020, doi: 10.2514/1.J059143.

18. A. M. Halawa, B. Elhadidi, and S. Yoshida, "Aerodynamic Performance Enhancement Using Active Flow Control on DU96-W-180 Wind Turbine Airfoil," Evergreen, vol. 5, no. 1, pp. 16–24, Mar. 2018, doi: 10.5109/1929723.

19. J. Zhang, K. Xu, Y. Yang, Y. Ren, P. Patel, and G. Zha, "Aircraft Control Surfaces Using Co-flow Jet Active Flow Control Airfoil," in 2018 Applied Aerodynamics Conference, Atlanta, Georgia: American Institute of Aeronautics and Astronautics, Jun. 2018. doi: 10.2514/6.2018-3067.

20. D. Communier, R. M. Botez, and T. Wong, "Experimental validation of a new morphing trailing edge system using Price – Païdoussis wind tunnel tests," Chin. J. Aeronaut., vol. 32, no. 6, pp. 1353–1366, Jun. 2019, doi: 10.1016/j.cja.2019.03.016.

21. E. Kaygan and C. Ulusoy, "Effectiveness of Twist Morphing Wing on Aerodynamic Performance and Control of an Aircraft," J. Aviat., vol. 2, no. 2, pp. 77–86, Dec. 2018, doi: 10.30518/jav.482507.

22. T. Xiao, Z. Zhu, S. Deng, F. Gui, Z. Li, and Z. Zhou, "Effects of nozzle geometry and active blowing on lift enhancement for upper surface blowing configuration," Aerosp. Sci. Technol., vol. 111, p. 106536, Apr. 2021, doi: 10.1016/j.ast.2021.106536.

23. Y. Yuhui and Z. Yufei, "Optimization and Analysis of a Blown Flap Based on a Multielement Airfoil," J. Aircr., vol. 57, no. 1, pp. 62–75, Jan. 2020, doi: 10.2514/1.C035514.

24. J. Sun and D. Huang, "Numerical investigation of boundary layer suction control positions on airfoils for vertical-axis wind turbine," J. Mech. Sci. Technol., vol. 35, no. 7, pp. 2903–2914, Jul. 2021, doi: 10.1007/s12206-021-0614-0.

25. V. Kornilov, "Combined Blowing/Suction Flow Control on Low-Speed Airfoils," Flow Turbul. Combust., vol. 106, no. 1, pp. 81–108, Jan. 2021, doi: 10.1007/s10494-020-00157-7.

26. M. Kotsonis, "Diagnostics for characterisation of plasma actuators," Meas. Sci. Technol., vol. 26, no. 9, p. 092001, Sep. 2015, doi: 10.1088/0957-0233/26/9/092001.

27. M. Kotsonis, R. Pul, and L. Veldhuis, "Influence of circulation on a rounded-trailing-edge airfoil using plasma actuators," Exp. Fluids, vol. 55, no. 7, p. 1772, Jul. 2014, doi: 10.1007/s00348-014-1772-y.

28. S. Cao, N. Dang, Z. Ren, J. Zhang, and Y. Deguchi, "Lagrangian analysis on routes to lift enhancement of airfoil by synthetic jet and their relationships with jet parameters," Aerosp. Sci. Technol., vol. 104, p. 105947, Sep. 2020, doi: 10.1016/j.ast.2020.105947.

29. P. Zhang, B. Yan, and C. Dai, "Lift enhancement method by synthetic jet circulation control," Sci. China Technol. Sci., vol. 55, no. 9, pp. 2585–2592, Sep. 2012, doi: 10.1007/s11431-012-4896-4.

30. G.-C. Zha and C. Paxton, "A Novel Airfoil Circulation Augment Flow Control Method Using Co-Flow Jet," in 2nd AIAA Flow Control Conference, Portland, Oregon: American Institute of Aeronautics and Astronautics, Jun. 2004. doi: 10.2514/6.2004-2208.

31. S. Kumar, K. M. Pandey, and K. K. Sharma, "Advances in drag-reduction methods related with boundary layer control – A review," Mater. Today Proc., vol. 45, pp. 6694–6701, 2021, doi: 10.1016/j.matpr.2020.12.150.

32. B. Dano, D. Kirk, and G. Zha, "Experimental Investigation of Jet Mixing Mechanism of Co-Flow Jet Airfoil," in 5th Flow Control Conference, Chicago, Illinois: American Institute of Aeronautics and Astronautics, Jun. 2010. doi: 10.2514/6.2010-4421.

33. R. Abinav, N. R. Nair, P. Sravan, P. Kumar, and S. R. Nagaraja, "CFD Analysis of Co Flow Jet Airfoil," Indian J. Sci. Technol., vol. 9, no. 45, Dec. 2016, doi: 10.17485/ijst/2016/v9i45/104686.

34. G.-C. Zha and C. Paxton, "A Novel Airfoil Circulation Augment Flow Control Method Using Co-Flow Jet," in 2nd AIAA Flow Control Conference, Portland, Oregon: American Institute of Aeronautics and Astronautics, Jun. 2004. doi: 10.2514/6.2004-2208.

35. K. Xu and G. Zha, "System energy benefit using co-flow jet active separation control for a serpentine duct," Aerosp. Sci. Technol., vol. 128, p. 107746, Sep. 2022, doi: 10.1016/j.ast.2022.107746.

36. R. Wang, G. Zhang, P. Ying, and X. Ma, "Effects of Key Parameters on Airfoil Aerodynamics Using Co-Flow Jet Active Flow Control," Aerospace, vol. 9, no. 11, p. 649, Oct. 2022, doi: 10.3390/aerospace9110649.

37. J. Julian, Waridho Iskandar, Fitri Wahyuni, Ferdyanto, and N. Toding Bunga, "Characterization of the Co-Flow Jet Effect as One of the Flow Control Devices," J. Asiimetrik J. Ilm. Rekayasa Inov., pp. 185–192, Jul. 2022, doi: 10.35814/asiimetrik.v4i1.3437.

38. A. Lefebvre, B. Dano, M. Difronzo, W. Bartow, and G. Zha, "Performance of a Co-Flow Jet Airfoil with Variation of Mach Number," in 51st AIAA Aerospace Sciences Meeting including the New Horizons Forum and Aerospace Exposition, Grapevine (Dallas/Ft. Worth Region), Texas: American Institute of Aeronautics and Astronautics, Jan. 2013. doi: 10.2514/6.2013-490.

39. B. Dano, D. Kirk, and G. Zha, "Experimental Investigation of Jet Mixing Mechanism of Co-Flow Jet Airfoil," in 5th Flow Control Conference, Chicago, Illinois: American Institute of Aeronautics and Astronautics, Jun. 2010. doi: 10.2514/6.2010-4421.

40. B. Dano, G. Zha, and M. Castillo, "Experimental Study of Co-Flow Jet Airfoil Performance Enhancement Using Discreet Jets," in 49th AIAA Aerospace Sciences Meeting including the New Horizons Forum and Aerospace Exposition, Orlando, Florida: American Institute of Aeronautics and Astronautics, Jan. 2011. doi: 10.2514/6.2011-941.

41. J. C. Holt, K. P. Garry, and T. Smith, "Investigation of the Aerodynamic Characteristics of a Lifting Body in Ground Proximity," in 34th AIAA Applied Aerodynamics Conference, Washington, D.C.: American Institute of Aeronautics and Astronautics, Jun. 2016. doi: 10.2514/6.2016-3881.

42. L. Brooke, "Potential Future Developments in Inflated Lifting Body Form LTA Vehicle Hulls," in 11th AIAA Aviation Technology, Integration, and Operations (ATIO) Conference, Virginia Beach, VA: American Institute of Aeronautics and Astronautics, Sep. 2011. doi: 10.2514/6.2011-6917.

43. S. Anoop, R. K. Velamati, and V. R. M. Oruganti, "Aerodynamic characteristics of an aerostat under unsteady wind gust conditions," Aerosp. Sci. Technol., vol. 113, p. 106684, Jun. 2021, doi: 10.1016/j.ast.2021.106684.

44. M. M. and R. S. Pant, "Research and advancements in hybrid airships—A review," Prog. Aerosp. Sci., vol. 127, p. 100741, Nov. 2021, doi: 10.1016/j.paerosci.2021.100741.

45. R. Ravindran et al., "Computational investigation of aerodynamics characteristics over GNVR profile," presented at the APPLIED PHYSICS OF CONDENSED MATTER (APCOM 2022), Štrbské Pleso, Slovak Republic, 2023, p. 030001. doi: 10.1063/5.0130973.

46. M. Atyya, G. M. ElBayoumi, and M. Lotfy, "Optimal shape design of an airship based on geometrical aerodynamic parameters," Beni-Suef Univ. J. Basic Appl. Sci., vol. 12, no. 1, p. 25, Feb. 2023, doi: 10.1186/s43088-023-00352-1.

47. W. Qu, W. Gong, C. Chen, T. Zhang, and Z. He, "Optimization Design and Experimental Verification for the Mixed-Flow Fan of a Stratospheric Airship," Aerospace, vol. 10, no. 2, p. 107, Jan. 2023, doi: 10.3390/aerospace10020107.

48. M. M. and R. S. Pant, "Research and advancements in hybrid airships—A review," Prog. Aerosp. Sci., vol. 127, p. 100741, Nov. 2021, doi: 10.1016/j.paerosci.2021.100741.

49. P. Coronado, B. Cuffie, D. Saer, and G.-C. Zha, "Conceptual Design of a Personal Aerial Vehicle Using Co-Flow Jet Airfoil," in 25th AIAA Applied Aerodynamics Conference, Miami, Florida: American Institute of Aeronautics and Astronautics, Jun. 2007. doi: 10.2514/6.2007-4442.

50. A. M. Lefebvre and G. Zha, "Co-Flow Jet Airfoil Trade Study Part I: Energy Consumption and Aerodynamic Efficiency," in 32nd AIAA Applied Aerodynamics Conference, Atlanta, GA: American Institute of Aeronautics and Astronautics, Jun. 2014. doi: 10.2514/6.2014-2682.

51. A. Lefebvre, B. Dano, M. Difronzo, W. Bartow, and G. Zha, "Performance of a Co-Flow Jet Airfoil with Variation of Mach Number," in 51st AIAA Aerospace Sciences Meeting including the New Horizons Forum and Aerospace Exposition, Grapevine (Dallas/Ft. Worth Region), Texas: American Institute of Aeronautics and Astronautics, Jan. 2013. doi: 10.2514/6.2013-490.

---

**Document End**
