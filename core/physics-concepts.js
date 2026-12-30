// Matching exercises. Each prompt has exactly one association in its table.
// Repeated labels are intentional in classification and rounding drills.
export const physicsConcepts = {
  't01-01':['Match the physical quantity to its coherent SI unit.',
    ['impulse','N·s'],['pressure','Pa'],['electric charge','C'],['power','W'],
    ['energy','J'],['electric potential','V'],['magnetic flux','Wb'],['frequency','Hz']],
  't01-02':['Match each measurement to its equivalent value. Square and cube length conversion factors when required.',
    ['3.2 km','3200 m'],['45 ms','0.045 s'],['180 cm²','0.018 m²'],['4.5 L','0.0045 m³'],
    ['3.6 kWh','12.96 MJ'],['90 km/h','25 m/s'],['0.72 g/cm³','720 kg/m³'],['0.25 μF','250 nF']],
  't01-03':['Use M for mass, L for length and T for time. Match each quantity to its dimensions.',
    ['acceleration','LT⁻²'],['force','MLT⁻²'],['momentum','MLT⁻¹'],['work','ML²T⁻²'],
    ['pressure','ML⁻¹T⁻²'],['power','ML²T⁻³'],['dynamic viscosity','ML⁻¹T⁻¹'],['angular momentum','ML²T⁻¹']],
  't01-05':['Find the dimensions of the coefficient k. Take s as distance, t as time, v as speed, F as force, m as mass, E as energy and P as power.',
    ['s = kt²','LT⁻²'],['v = ks','T⁻¹'],['F = kv','MT⁻¹'],['F = ks','MT⁻²'],
    ['E = kt','ML²T⁻³'],['F = kv²','ML⁻¹'],['P = kt²','ML²T⁻⁵'],['E = ks³','ML⁻¹T⁻²']],
  'n-measure-03':['Reduce each named unit to SI base units.',
    ['newton','kg·m·s⁻²'],['joule','kg·m²·s⁻²'],['pascal','kg·m⁻¹·s⁻²'],['coulomb','A·s'],
    ['watt','kg·m²·s⁻³'],['volt','kg·m²·s⁻³·A⁻¹'],['tesla','kg·s⁻²·A⁻¹'],['ohm','kg·m²·s⁻³·A⁻²']],
  'n-measure-05':['Count significant figures in each recorded measurement. Leading zeros only locate the decimal point.',
    ['0.0037','2'],['2.080','4'],['5.00 × 10⁶','3'],['0.020030','5'],
    ['6 × 10⁻³','1'],['1.00600','6'],['0.00701','3'],['0.0200','3']],
  't25-03':['Classify each observation for a bulk magnetic material at the stated conditions.',
    ['small negative susceptibility','Diamagnetic'],['small positive susceptibility from independent atomic moments','Paramagnetic'],
    ['spontaneous alignment in domains in pure iron','Ferromagnetic'],['a bismuth sample at room temperature','Diamagnetic'],
    ['aluminium at room temperature','Paramagnetic'],['nickel below its Curie point','Ferromagnetic'],
    ['a nickel sample well above its Curie point','Paramagnetic'],['an induced moment opposing the applied field in copper','Diamagnetic']],
  't34-04':['Identify the logic operation from the output bits for inputs 00, 01, 10, 11 in that order. A is the first input and B is the second.',
    ['0001','AND'],['0111','OR'],['1110','NAND'],['1000','NOR'],
    ['1100','NOT A'],['1010','NOT B'],['0011','A'],['0101','B']],
  'n-diodelab-03':['Identify the best match among an ordinary silicon rectifier diode, a visible LED, an ideal resistor and an ideal capacitor.',
    ['emits visible light in forward bias','LED'],['steady current proportional to voltage in either direction','Resistor'],
    ['stores separated charge and blocks steady DC','Capacitor'],['non-luminous rectification with a typical forward drop near 0.7 V','Rectifier diode'],
    ['its capacitance is marked in μF','Capacitor'],['red light appears with a forward drop near 1.9 V','LED'],
    ['a 1 kΩ component with a straight I–V line through the origin','Resistor'],['a non-emitting p–n device used to rectify mains-frequency AC','Rectifier diode']]
};

export const resistorProblems = [
  [
    "A 3 Ω resistor and a 7 Ω resistor are connected in series. What resistance does the pair present to the source?",
    [
      "2.1 Ω",
      "4 Ω",
      "10 Ω",
      "21 Ω"
    ],
    2,
    "Both resistors carry the same current I. The voltage drops add to 3I + 7I = 10I, so the equivalent resistance is 10 Ω."
  ],
  [
    "Three identical 12 Ω resistors are connected in parallel. What is their equivalent resistance?",
    [
      "4 Ω",
      "6 Ω",
      "12 Ω",
      "36 Ω"
    ],
    0,
    "Each branch carries V/12. The total current is 3V/12 = V/4, so the combination is equivalent to 4 Ω."
  ],
  [
    "A 5 Ω resistor is connected across an ideal voltage source. A second resistor of finite positive resistance is added in parallel. Which statement must be true?",
    [
      "The total current falls.",
      "The voltage across the original resistor falls.",
      "The total resistance becomes greater than 5 Ω.",
      "The total resistance becomes less than 5 Ω."
    ],
    3,
    "The added branch draws extra current at the same voltage. Since the source voltage is unchanged, V divided by total current decreases."
  ],
  [
    "A 2 Ω resistor and a 6 Ω resistor are connected in series across an ideal 16 V battery. What is the voltage across the 6 Ω resistor?",
    [
      "4 V",
      "12 V",
      "8 V",
      "16 V"
    ],
    1,
    "The total resistance is 8 Ω. The current is 16/8 = 2 A, so the 6 Ω resistor has a voltage drop of 2 × 6 = 12 V."
  ],
  [
    "An ideal 18 V source supplies a 3 Ω resistor in series with a parallel pair of 6 Ω and 12 Ω resistors. What current flows in the 12 Ω branch?",
    [
      "3/7 A",
      "6/7 A",
      "9/7 A",
      "18/7 A"
    ],
    1,
    "The parallel pair is 4 Ω, giving a total of 7 Ω. The pair has a voltage of (18/7) × 4 = 72/7 V. Dividing by 12 Ω gives 6/7 A."
  ],
  [
    "A 4 Ω resistor is in series with the parallel combination of an unknown resistor X and a 12 Ω resistor. The network draws 2 A from an ideal 20 V source. What is X?",
    [
      "3 Ω",
      "6 Ω",
      "8 Ω",
      "12 Ω"
    ],
    3,
    "The network is 20/2 = 10 Ω, so the parallel pair must be 6 Ω. Thus 1/X = 1/6 − 1/12 = 1/12, giving X = 12 Ω."
  ],
  [
    "A 4 Ω resistor is in series with two parallel 8 Ω resistors across an ideal 12 V source. One 8 Ω branch breaks open. By what factor does the power in the other 8 Ω resistor change (final divided by initial)?",
    [
      "16/9",
      "4/3",
      "2/3",
      "9/16"
    ],
    0,
    "Initially the pair is 4 Ω and has 6 V across it. With one branch open, the remaining 8 Ω resistor has 8 V across it. For the same resistance, power scales with voltage squared, so the ratio is (8/6)² = 16/9."
  ],
  [
    "A square ABCD has a 6 Ω resistor along each side and an additional 6 Ω resistor on diagonal AC. No other connections are present. What is the equivalent resistance between adjacent vertices A and B?",
    [
      "2 Ω",
      "3 Ω",
      "15/4 Ω",
      "9/4 Ω"
    ],
    2,
    "The path A–D–C gives 12 Ω in parallel with diagonal AC, giving 4 Ω between A and C in that part of the circuit. Add CB to obtain 10 Ω. This route is in parallel with AB, so the result is 60/16 = 15/4 Ω."
  ],
  [
    "Two unequal positive resistors have an equivalent resistance of 18 Ω in series and 4 Ω in parallel. They are now connected in series across 36 V. How much power does the larger resistor dissipate?",
    [
      "24 W",
      "36 W",
      "72 W",
      "48 W"
    ],
    3,
    "Their sum is 18 Ω and their product is 4 × 18 = 72 Ω². The two values are 6 Ω and 12 Ω. The series current is 2 A. The larger resistor dissipates 2² × 12 = 48 W."
  ],
  [
    "An ideal 12 V source is connected between A and B. The path A–C–B contains 2 Ω then 4 Ω, and A–D–B contains 4 Ω then 2 Ω. An ideal switch connects C and D. By what percentage does the total source current increase when the initially open switch is closed?",
    [
      "6.25%",
      "12.5%",
      "25%",
      "33.3%"
    ],
    1,
    "With the switch open, two 6 Ω paths in parallel give 3 Ω, drawing 4 A. Closing the switch joins C and D. Each half is 2 Ω in parallel with 4 Ω, so the total is 8/3 Ω and the current is 4.5 A. The increase is 100 × 0.5/4 = 12.5%."
  ]
];
