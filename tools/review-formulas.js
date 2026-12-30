// Separately specified reference calculations in the units requested by each stem.
// Do not import the production calculators here. Keep this file independent.
const {sqrt, hypot, cbrt, log, log10, exp, cos, sin, atan, PI:pi}=Math;
const mu=4*pi*1e-7;
export const formulaP={
  "em-t32-04": (x,y)=>x*1e-9*y/3e8*1e18, // X-rays in the electromagnetic spectrum
  "measure": (x,y)=>x*0.1*y, // Units and measurements
  "n-measure-04": (x,y)=>x-x*(y-1)/y, // Least count
  "n-measure-06": (x,y)=>x+y, // Measurement errors
  "motion": (x,y)=>x*y*(y/2), // Kinematics
  "t04-01": (x,y)=>x-y, // Position, distance and displacement
  "t04-02": (x,y)=>x/y, // Speed and velocity
  "t04-03": (x,y)=>(x-5)/y, // Acceleration
  "t04-04": (x,y)=>4*y+0.5*(x-4)*y, // Motion graphs
  "t04-05": (x,y)=>x/2*(x/y), // Uniform acceleration
  "t05-01": (x,y)=>x*(2*y/10), // Projectile motion
  "t05-02": (x,y)=>x-(-y), // Relative motion
  "n-motion-01": (x,y)=>x+(-y), // Reference frames
  "n-motion-02": (x,y)=>8+y*x, // Position in straight-line motion
  "n-motion-04": (x,y)=>3*x+2*(x+y), // Uniform and non-uniform motion
  "n-motion-06": (x,y)=>2/(1/x+1/y), // Average speed and instantaneous velocity
  "n-motion-09": (x,y)=>sqrt(x*x+y*y), // Scalars and vectors
  "t03-03": (x,y)=>hypot(x+y/2,y*sqrt(3)/2), // Vector addition and subtraction
  "t03-08": (x,y)=>x*y*cos(pi/3), // Scalar product
  "n-motion-12": (x,y)=>x/100*y*sin(pi/6), // Vector product
  "t03-05": (x,y)=>y*x, // Unit vectors and vector resolution
  "n-motion-15": (x,y)=>hypot(5*x,5*y), // Motion in a plane
  "n-motion-17": (x,y)=>(x*y)**2/x, // Uniform circular motion
  "forces": (x,y)=>x/y, // Laws of motion
  "t06-01": (x,y)=>10*x+x*y, // Newton's laws and types of forces
  "t07-01": (x,y)=>y*(10*x), // Static and kinetic friction
  "t08-04": (x,y)=>sqrt(10*y*x), // Banking of roads
  "n-forces-01": (x,y)=>y+x, // Force, inertia and Newton's first law
  "n-forces-02": (x,y)=>x/2*y*1e-3, // Momentum, impulse and Newton's second law
  "n-forces-03": (x,y)=>x/y, // Newton's third law
  "n-forces-04": (x,y)=>x/y, // Conservation of linear momentum and applications
  "n-forces-05": (x,y)=>sqrt(x*x+y*y), // Equilibrium under concurrent forces
  "n-forces-07": (x,y)=>y*x, // Friction laws and rolling friction
  "t08-03": (x,y)=>y*y/2*x, // Centripetal force in uniform circular motion
  "n-forces-09": (x,y)=>(y*10)**(-1)*x*x, // Vehicles on level circular roads
  "work": (x,y)=>x*y-5*y, // Work, energy and power
  "t09-01": (x,y)=>2*y+(x-2)*y/2, // Work
  "t09-02": (x,y)=>10*5*x+0.5*x*y**2, // Energy
  "t09-03": (x,y)=>x*10*y, // Power
  "t10-02": (x,y)=>.5*x*y*y-x*(y/2)**2, // Collisions
  "n-work-03": (x,y)=>sqrt(2*x*y/2), // Work–energy theorem
  "n-work-05": (x,y)=>.5*x*(y/100)**2, // Spring potential energy
  "n-work-06": (x,y)=>sqrt(y*y+2*10*x), // Conservation of mechanical energy
  "n-work-07": (x,y)=>x*y, // Conservative and non-conservative forces
  "n-work-08": (x,y)=>y*10*x/2+y*10*2*x, // Motion in a vertical circle
  "spin": (x,y)=>.5*x*y**2, // Rotation and centre of mass
  "t10-01": (x,y)=>y/(1+2/x), // Centre of mass
  "t11-01": (x,y)=>y*x, // Rotational kinematics
  "t11-02": (x,y)=>x*y**2/12+x*(y/2)**2, // Moment of inertia
  "t11-03": (x,y)=>x*y*.01*sin(pi/6), // Torque
  "t11-05": (x,y)=>3*(x/y), // Fixed-axis rotation
  "t11-06": (x,y)=>10*x/y, // Angular momentum
  "n-spin-06": (x,y)=>sqrt(x)/sqrt(y), // Radius of gyration
  "n-spin-07": (x,y)=>x*y**2+x*y**2, // Parallel and perpendicular axis theorems and applications
  "n-spin-08": (x,y)=>x*y/.5, // Rigid body equilibrium
  "n-spin-09": (x,y)=>(2+(2+x*y))*y/2, // Equations of rigid body rotation
  "n-spin-10": (x,y)=>.01*x*y, // Linear and angular motion compared
  "gravity": (x,y)=>x*1e12/(y*1e6)**2, // Gravitation
  "t18-02": (x,y)=>x*y, // Gravitational potential and energy
  "t18-03": (x,y)=>x*y, // Variation of gravitational acceleration
  "t18-04": (x,y)=>sqrt(2*x*y*1e6)/1000, // Escape velocity
  "t18-05": (x,y)=>(x*1000)**2/(y*1e6), // Circular orbits
  "t18-06": (x,y)=>sqrt((x*x)*y**3), // Kepler's laws
  "t18-01": (x,y)=>x/y, // Gravitational force and field
  "n-gravity-01": (x,y)=>6.67e-11*x/(y*y)*1e9, // Universal law of gravitation
  "n-gravity-06": (x,y)=>sqrt(x*1e12/(y*1e6))/1000, // Satellite motion and orbital velocity
  "n-gravity-07": (x,y)=>0.5*x*(1000*y)**2/1e6, // Satellite period and energy
  "elastic": (x,y)=>x*0.001/y*1e6, // Elasticity
  "t14-01": (x,y)=>x/(y*1e-6)*1e-6, // Stress and strain
  "t14-02": (x,y)=>x/(y*.01), // Hooke's law
  "t14-03": (x,y)=>x*1e9*y*1e-3*1e-6, // Stress–strain curves
  "t14-04": (x,y)=>x*1e6/(y/1000)/1e9, // Elastic moduli
  "fluid": (x,y)=>x*1e-4*y*1000, // Fluids and surfaces
  "t15-01": (x,y)=>x*10*y/1000, // Pressure and its variation with height
  "t15-05": (x,y)=>y*x, // Pascal's law
  "t15-07": (x,y)=>x*y, // Streamline flow
  "t15-08": (x,y)=>1000*(x*x-y*y)/2000, // Bernoulli's principle and applications
  "t15-09": (x,y)=>2*x*1e-3*y*1e-4*1e6, // Surface tension
  "t15-06": (x,y)=>x*10*y*1e-3, // Archimedes' principle
  "n-fluid-03": (x,y)=>(2/9)*900*10*(x*.001)**2/y*1000, // Viscosity, Stokes' law and terminal velocity
  "n-fluid-05": (x,y)=>2000*(x*.001)/(1000*y*.001), // Turbulent flow and critical velocity
  "n-fluid-08": (x,y)=>2*(x/1000)/(y/1000), // Contact angle and excess pressure on curved surfaces
  "n-fluid-09": (x,y)=>2*x*.001/(1000*10*.001*y)*1000, // Drops, bubbles and capillary rise
  "heat": (x,y)=>x*4200*y/1000, // Heat transfer and calorimetry
  "t13-01": (x,y)=>20e-6*x*y*1000, // Thermal expansion
  "t13-02": (x,y)=>293.15+60*x/(x+y), // Calorimetry
  "t13-03": (x,y)=>20*x/(y*.01), // Heat transfer by conduction
  "n-heat-01": (x,y)=>x/y, // Heat and temperature
  "n-heat-04": (x,y)=>x*.001*y*1e3, // Phase changes and latent heat
  "n-heat-06": (x,y)=>5.67e-8*x*(100*y)**4, // Convection and radiation
  "therm": (x,y)=>x-y, // Thermodynamics
  "t16-02": (x,y)=>100*(x-y)/x, // Reversible and irreversible processes
  "t16-03": (x,y)=>x-y, // First law of thermodynamics
  "t16-04": (x,y)=>100/(1+y/x), // Second law of thermodynamics
  "n-therm-01": (x,y)=>273.15+x/y-10/y, // Thermal equilibrium, temperature and the zeroth law
  "n-therm-02": (x,y)=>x+y, // Heat, work and internal energy
  "n-therm-04": (x,y)=>x*8.31*300*log(y), // Isothermal and adiabatic changes
  "gas": (x,y)=>x*8.31*y/.00831/1000, // Gases and heat capacity
  "n-gas-01": (x,y)=>x*1000*y*.001/8.31/300, // Ideal gas equation of state
  "n-gas-02": (x,y)=>1000*x*y*.001, // Work of gas compression
  "n-gas-03": (x,y)=>x*y**2/3*1e-3, // Kinetic theory assumptions and gas pressure
  "n-gas-04": (x,y)=>sqrt(3*8.31*x/(y*.001)), // Temperature and molecular RMS speed
  "n-gas-05": (x,y)=>5*x*8.31*y/2, // Degrees of freedom
  "n-gas-06": (x,y)=>1.5*8.31*x*y+8.31*x*y, // Equipartition and gas heat capacities
  "n-gas-07": (x,y)=>1e9/(sqrt(2)*pi*(y*1e-10)**2*x*1e25), // Mean free path
  "n-gas-08": (x,y)=>x/y*6.02e23/1e23, // Avogadro's number
  "shm": (x,y)=>x*y, // Oscillations
  "t12-01": (x,y)=>y*x, // Simple harmonic motion (SHM) equations
  "t12-02": (x,y)=>x*(y*.01)**2/2*1000, // Energy in SHM
  "t12-03": (x,y)=>2*pi/sqrt(y/x), // Dynamics and time period of SHM
  "t12-04": (x,y)=>.05*x+.05*y, // Spring-block systems
  "n-shm-01": (x,y)=>x/y, // Period, frequency and displacement over time
  "n-shm-02": (x,y)=>y*(1/x), // Periodic functions
  "n-shm-06": (x,y)=>2*pi/sqrt(y/x), // Simple pendulum period derivation
  "wave": (x,y)=>x*y*.01, // Mechanical waves
  "t17-01": (x,y)=>sqrt(x/(y*.001)), // Travelling waves
  "t17-03": (x,y)=>x+y, // Superposition and interference
  "t17-04": (x,y)=>x*(y/2), // Reflection of waves
  "t17-05": (x,y)=>x/(4*y), // Standing waves
  "n-wave-01": (x,y)=>x/y, // Longitudinal and transverse waves
  "t17-02": (x,y)=>x/y, // Progressive wave displacement equation
  "n-wave-04": (x,y)=>sqrt(x*x+y*y), // Wave superposition
  "n-wave-07": (x,y)=>120/(2*y/x), // Fundamental mode and harmonics
  "n-wave-08": (x,y)=>x*y, // Beats
  "field": (x,y)=>x*1e-6*y*1000, // Electric fields
  "t20-01": (x,y)=>x/2+y/2, // Electric charge
  "t20-02": (x,y)=>9e9*x*1e-6*y*1e-6/.09, // Coulomb's law
  "t20-03": (x,y)=>9e9*x*1e-9/(y*y), // Electric fields and field lines
  "t20-04": (x,y)=>x*.01*y, // Conductors and insulators
  "t20-05": (x,y)=>x*2*pi*(.01*y), // Continuous charge distributions
  "t20-07": (x,y)=>x*y*cos(pi/3), // Electric flux
  "t20-08": (x,y)=>2*9e9*x*1e-9/y, // Gauss's law and applications
  "n-field-03": (x,y)=>hypot(9*x,9*y), // Superposition of forces for multiple charges
  "n-field-06": (x,y)=>2*9e9*(x*1e-9)/(y**3), // Electric dipoles and their fields
  "n-field-07": (x,y)=>x*1e-6*y*sin(pi/6)*1e6, // Dipole torque in a uniform electric field
  "potential": (x,y)=>9e9*x*1e-9/y, // Electric potential
  "t21-01": (x,y)=>9e9*x*1e-6*y*1e-6/.5*1e3, // Electrostatic potential energy of a system of charges
  "t21-04": (x,y)=>9e9*x*1e-9*cos(pi/3)/y**2, // Potential due to a dipole
  "n-potential-01": (x,y)=>x*.001*y*1e3, // Point charge potential and potential difference
  "n-potential-03": (x,y)=>9*(x+y/2), // Potential from multiple charges
  "t21-03": (x,y)=>x/(.01*y), // Equipotential surfaces
  "n-potential-06": (x,y)=>x*y-(-x*y), // Dipole potential energy in an electrostatic field
  "cap": (x,y)=>6*x+6*y, // Capacitance
  "t23-01": (x,y)=>x/y, // Capacitors and capacitance
  "t23-02": (x,y)=>1/(1/x+1/y), // Combinations of capacitors
  "t23-03": (x,y)=>x*y, // Dielectrics and polarisation
  "t23-06": (x,y)=>3*8.85*(x*1e-4)/(y*.001), // Dielectric insertion
  "t23-05": (x,y)=>1e3*x*y*1e-6*1e3, // Charging a capacitor
  "n-cap-05": (x,y)=>.5*x*1e-6*y**2*1e6, // Energy stored in a capacitor
  "current": (x,y)=>x/(y+4), // Current electricity
  "t22-01": (x,y)=>x/y, // Electric current in conductors
  "t22-02": (x,y)=>x-(1-y), // Kirchhoff's laws
  "t22-04": (x,y)=>100/(x/y), // Wheatstone bridge
  "t22-07": (x,y)=>x*2/(x*.5+y), // Cells and their combinations
  "t22-06": (x,y)=>x*x*y*20, // Heating effect of current
  "t22-08": (x,y)=>x/(y*1e3)*1e3, // Electrical measuring instruments
  "n-current-02": (x,y)=>x*(y/1e3)*1e3, // Drift velocity, mobility and current
  "n-current-03": (x,y)=>x*1e-3*y*1e3, // Ohm's law and resistance
  "n-current-04": (x,y)=>x*.001/(y*.001), // Ohmic and non-ohmic voltage–current curves
  "n-current-05": (x,y)=>x*(x/y), // Electrical energy and power
  "n-current-06": (x,y)=>x*1e-6*y/1e-6, // Resistivity and conductivity
  "n-current-08": (x,y)=>x+x*.004*y, // Resistance and temperature
  "n-current-09": (x,y)=>12-y*x, // Cell EMF, terminal voltage and internal resistance
  "n-current-13": (x,y)=>y/(100/x-1), // Metre bridge
  "magnet": (x,y)=>x/y, // Magnetic fields
  "t24-02": (x,y)=>mu*x/(2*y*.01)*1e6, // Biot–Savart law
  "t24-04": (x,y)=>mu*x*y*1000, // Ampere's law and applications
  "t24-05": (x,y)=>x*1e-6*y*2*sin(pi/6)*1e6, // Magnetic force on a moving charge
  "t24-06": (x,y)=>x/(y*.001)/1000, // Lorentz force and motion in combined fields
  "t24-07": (x,y)=>x*.4*y, // Force on a current-carrying conductor
  "t24-09": (x,y)=>x*y*1e-4*.2*1e3, // Torque on a current loop
  "t25-01": (x,y)=>200*x*y*1e-4, // Bar magnets
  "t24-03": (x,y)=>mu*x/(2*pi*y*.01)*1e6, // Magnetic fields of current-carrying rings and rods
  "n-magnet-04": (x,y)=>x*1+y, // Force on charges in uniform electric and magnetic fields
  "n-magnet-06": (x,y)=>mu*x*x/(2*pi*y*.01)*1e6, // Parallel currents and the definition of the ampere
  "n-magnet-08": (x,y)=>x/y, // Moving coil galvanometer sensitivity
  "n-magnet-09": (x,y)=>x/(.001*y)-50, // Galvanometer conversion to ammeter and voltmeter
  "n-magnet-10": (x,y)=>50*x*y*1e-4, // Magnetic dipole moment of a current loop
  "n-magnet-12": (x,y)=>mu/(4*pi)*x/y**3*1e6, // Axial and equatorial fields of a bar magnet
  "n-magnet-13": (x,y)=>x*(y*.001)*sin(pi/6)*1e3, // Magnetic dipole torque in a uniform field
  "n-magnet-15": (x,y)=>x/y, // Temperature and magnetic properties
  "induction": (x,y)=>.5*y*x, // Electromagnetic induction
  "t26-02": (x,y)=>x*.001/y*1e3, // Lenz's law
  "t26-03": (x,y)=>x*.004/(y*.001), // Faraday's law
  "t26-04": (x,y)=>x*1e-4*y*1000, // Induced EMF
  "t26-05": (x,y)=>x*.001*y/.005, // Self-inductance
  "t26-06": (x,y)=>x*.001*y*1000, // Mutual inductance
  "n-induction-04": (x,y)=>(x*.001)**2/(y*.001)*1000, // Eddy currents
  "ac": (x,y)=>x/sqrt(100+y*y), // AC circuits
  "t27-05": (x,y)=>.5/pi/sqrt(x*.001*y*1e-6), // Series LCR circuits and resonance
  "t27-07": (x,y)=>x/100*y, // Transformers
  "t27-02": (x,y)=>(x/sqrt(2))**2/y, // Alternating currents and circuits
  "n-ac-02": (x,y)=>x/sqrt(2)*y, // Peak and RMS current and voltage
  "n-ac-03": (x,y)=>2*pi*x*y*.001, // Reactance and impedance
  "n-ac-05": (x,y)=>x*2*y, // AC power and wattless current
  "n-ac-06": (x,y)=>.4*x*1e-4*y*1e3, // AC generator
  "em": (x,y)=>3e8*y*1e-6/(3e8/(x*1e6)), // Electromagnetic waves
  "t28-01": (x,y)=>3e8*x*1e-9*y, // Characteristics of electromagnetic waves
  "n-em-01": (x,y)=>8.85e-12*x*y*1e12, // Displacement current
  "n-em-03": (x,y)=>3e8/(x*1e9)*y*100, // Spectrum from radio waves through microwaves, infrared and visible light
  "n-em-04": (x,y)=>x*y*1e6/1e6, // Ultraviolet and gamma rays
  "n-em-06": (x,y)=>x*300/2/y, // Applications of electromagnetic waves
  "ray": (x,y)=>100/(x+y), // Ray optics
  "t29-01": (x,y)=>2*x+2*y, // Plane mirrors
  "t29-02": (x,y)=>1/(1/y-1/x), // Reflection at curved surfaces
  "t29-03": (x,y)=>x/y, // Refraction of light
  "t29-04": (x,y)=>.5*x+.5*y, // Prisms
  "t29-05": (x,y)=>y/x, // Total internal reflection
  "t29-06": (x,y)=>x/(1-1/y), // Refraction at spherical surfaces
  "t29-07": (x,y)=>1/((y-1)*(1/x+1/x)), // Thin lenses
  "n-ray-01": (x,y)=>(x+x)*y, // Reflection of light
  "n-ray-07": (x,y)=>x*y, // Magnification
  "n-ray-08": (x,y)=>x+(-y), // Lens power and thin lenses in contact
  "n-ray-10": (x,y)=>x*(25/y), // Microscope magnifying power
  "n-ray-11": (x,y)=>x/y, // Reflecting and refracting astronomical telescopes and magnifying power
  "optwave": (x,y)=>(x*1e-6)/(y*1e-9), // Wave optics
  "t30-01": (x,y)=>x*y*.001*1000, // Huygens' principle
  "t30-02": (x,y)=>x*x+y*y+2*x*y, // Interference of light
  "t30-09": (x,y)=>sin(atan(x))*y, // Polarisation and Brewster's law
  "n-optwave-02": (x,y)=>.6/(x/y), // Huygens' construction for reflection and refraction
  "n-optwave-04": (x,y)=>600e-9*x/(y*.001)*1e3, // Young's double slit and fringe width
  "n-optwave-05": (x,y)=>2*500e-9*x/(y*.001)*1e3, // Single slit diffraction and central maximum width
  "n-optwave-07": (x,y)=>x*y**2, // Applications of polarised light and Polaroids
  "dual": (x,y)=>x*6.63e-34/(y*1e-9)/1e-27, // Photons and matter waves
  "t31-01": (x,y)=>x*(1240/y), // Wave–particle duality
  "t31-02": (x,y)=>1.6e-19*x*1e12*y*1e9, // Photoelectric effect
  "n-dual-03": (x,y)=>x*1e-6*y*.001*1e9, // Observations by Hertz and Lenard
  "n-dual-04": (x,y)=>x-y, // Einstein's photoelectric equation and photons
  "n-dual-05": (x,y)=>6.63e-34/(x*1e-27*y*1e3)*1e9, // Matter waves and the de Broglie relation
  "atom": (x,y)=>y*(13.6/x**2), // Atomic models
  "t32-02": (x,y)=>y*(13.6-13.6/x**2), // Atomic and hydrogen spectra
  "t32-04": (x,y)=>x*(1.24/y), // X-rays
  "n-atom-01": (x,y)=>(2*x*1.44)/y, // Alpha scattering and Rutherford's model
  "n-atom-02": (x,y)=>.0529*x**2/y, // Bohr model and energy levels
  "n-atom-03": (x,y)=>y*(13.6/4-13.6/x**2), // Hydrogen spectrum
  "nucleus": (x,y)=>y*x, // Nuclear physics
  "t33-01": (x,y)=>cbrt(x)/cbrt(y), // Atomic nucleus
  "t33-02": (x,y)=>x*(.5**y), // Radioactivity and radioactive decay
  "n-nucleus-02": (x,y)=>(x*931.5)*y, // Atomic masses and mass–energy equivalence
  "n-nucleus-03": (x,y)=>(x/y)/931.5*1e3, // Mass defect and binding energy per nucleon versus mass number
  "n-nucleus-04": (x,y)=>x*17.6*y, // Nuclear fission and fusion
  "devices": (x,y)=>(x-.7)/(y*1000)*1e3, // Semiconductor devices
  "t34-02": (x,y)=>x/y/pi, // P–N junction diodes and applications
  "n-devices-01": (x,y)=>x*1e20*y*1.6e-19, // Semiconductors
  "n-devices-03": (x,y)=>x*.001*y*.001*1000, // LED, photodiode and solar cell characteristics
  "n-devices-04": (x,y)=>(x-5)/(y*1e3)*1e3, // Zener diode characteristics and voltage regulation
  "lengthlab": (x,y)=>x-y, // Precision instruments
  "t19-01": (x,y)=>x+y/10, // Vernier callipers
  "t19-02": (x,y)=>x+y/100-.03, // Screw gauge
  "mechlab": (x,y)=>4*9.87*x/(y*y), // Mechanics experiments
  "n-mechlab-01": (x,y)=>100*(x-y)/x, // Pendulum energy loss from amplitude squared versus time
  "n-mechlab-02": (x,y)=>100*x/y, // Metre scale and moments to measure mass
  "n-mechlab-03": (x,y)=>x*2/(1e-6*y*.001)/1e9, // Young's modulus of a metal wire
  "n-mechlab-04": (x,y)=>1000*10*x*.001*y*.001/2*1e3, // Water surface tension, capillary rise and detergent effects
  "n-mechlab-05": (x,y)=>(2/9)*900*10*(x*.001)**2/(y*.001), // Viscosity from terminal speed of a sphere
  "thermallab": (x,y)=>x*y/100, // Heat and sound experiments
  "n-thermallab-01": (x,y)=>2*(500+x)*(.335+y/1000), // Sound speed in air with a resonance tube at room temperature
  "n-thermallab-02": (x,y)=>x*4.2*y/(100*40), // Specific heat of solids and liquids by mixtures
  "electriclab": (x,y)=>x*y*.001*1e3, // Circuit experiments
  "n-electriclab-01": (x,y)=>x*(y*1e-6)/2*1e6, // Wire resistivity with a metre bridge
  "n-electriclab-02": (x,y)=>x/(y/1e3), // Wire resistance from Ohm's law
  "n-electriclab-03": (x,y)=>1/(1/y-1/x), // Galvanometer resistance and figure of merit by half deflection
  "lightlab": (x,y)=>1/(1/x+1/y), // Optics experiments
  "n-lightlab-01": (x,y)=>.5*x-.5*y, // Parallax focal lengths of convex and concave mirrors and a convex lens
  "n-lightlab-02": (x,y)=>x+x-y, // Triangular prism deviation versus incidence angle
  "n-lightlab-03": (x,y)=>1+y/x, // Glass slab refractive index using a travelling microscope
  "diodelab": (x,y)=>(6-x)/(y*1e3)*1e3, // Electronics experiments
  "n-diodelab-01": (x,y)=>x*1e-3/(y*1e-3), // Forward and reverse characteristics of a p-n junction
  "n-diodelab-02": (x,y)=>x-y*.001*1000, // Zener curve and reverse breakdown voltage
};
export const formulaC={
  "t67-06": (x,y)=>x/y*6.022e23/1e23, // Atomic mass unit and gram atomic mass
  "t67-09": (x,y)=>100/(1+y/x), // Percentage composition
  "t67-11": (x,y)=>x/y, // Mole concept
  "t67-13": (x,y)=>2*x*(y/100), // Stoichiometry
  "t67-14": (x,y)=>x*(y*.001)/.1, // Concentration terms and applications
  "t74-02": (x,y)=>x/(y*.001), // Concentration terms
  "n-structure-01": (x,y)=>1240/x-y, // Electromagnetic radiation and the photoelectric effect
  "n-structure-04": (x,y)=>x*x/y, // Deriving electron energies and orbital radii
  "n-structure-05": (x,y)=>6.626e-34/(x*1e-27*y*1e4)*1e12, // Matter duality and de Broglie wavelength
  "n-structure-06": (x,y)=>1.055e-34/(2*x*1e-27*y*1e-9), // Heisenberg uncertainty principle
  "t78-01": (x,y)=>x-(-y), // Ionic bonding and lattice energy
  "t78-08": (x,y)=>x*(y*4.8), // Dipole moment
  "t78-13": (x,y)=>x+x-y, // Bond dissociation enthalpy
  "t70-03": (x,y)=>-(x*1e5)*(y*.001), // Work, heat and internal energy
  "t70-04": (x,y)=>x+(-y), // First law of thermodynamics
  "t70-05": (x,y)=>x*2*y, // Enthalpy and heat capacity
  "t70-10": (x,y)=>x-y, // Entropy and the second law
  "t70-14": (x,y)=>x-300*y/1000, // Gibbs free energy
  "n-enthalpy-06": (x,y)=>x+(-y), // Hess's law
  "n-enthalpy-09": (x,y)=>x+y, // Sublimation and phase change enthalpies
  "n-enthalpy-10": (x,y)=>x-y, // Hydration, ionisation and solution enthalpies
  "n-enthalpy-14": (x,y)=>-8.314*x*y/1000, // Standard Gibbs energy change and the equilibrium constant
  "t74-08": (x,y)=>x/y, // Abnormal molar masses and van 't Hoff factor
  "n-solution-02": (x,y)=>y*x, // Vapour pressure and Raoult's law
  "n-solution-05": (x,y)=>1-y/(x+y), // Relative lowering of vapour pressure
  "n-solution-06": (x,y)=>x*y, // Freezing point depression and boiling point elevation
  "n-solution-07": (x,y)=>.08206*x*.001*y, // Osmotic pressure
  "n-solution-08": (x,y)=>1.86*x/(.1*y), // Molecular mass from colligative properties
  "t72-03": (x,y)=>x**2*y**2, // Equilibrium constants and stoichiometric coefficients
  "t72-07": (x,y)=>(x*1000/8.314)*(y/1e4), // Temperature dependence of the equilibrium constant
  "t72-08": (x,y)=>x+2.494*y, // Free energy and equilibrium
  "t72-02": (x,y)=>x**2*y*2, // Law of mass action
  "t72-04": (x,y)=>y/(x*x), // Reaction quotient
  "n-eq-03": (x,y)=>x/y, // Henry's law
  "n-eq-05": (x,y)=>x*(.08206*y), // Equilibrium constants Kp and Kc and their meaning
  "t73-03": (x,y)=>(x*1e-14)/(y*1e-7)/1e-7, // Autoionisation of water
  "t73-04": (x,y)=>log10(y)-log10(x), // pH scale and calculations
  "t73-05": (x,y)=>(x*y*.01)**2/(x-x*y*.01), // Ionisation of weak electrolytes
  "t73-07": (x,y)=>4.75+log10(x)-log10(y), // Buffer solutions
  "t73-10": (x,y)=>(x*.001)*(y*.001)**2*1e9, // Solubility and solubility product
  "n-ions-07": (x,y)=>(x*1e-10)/y*1e10, // Common ion effect
  "t76-03": (x,y)=>x/y*1000, // Conductance and conductivity measurements
  "t76-05": (x,y)=>1000*(x/1000)/y, // Concentration dependence of conductivity
  "t76-06": (x,y)=>x+y+y, // Kohlrausch's law
  "t76-16": (x,y)=>x-(.0592*y)/2, // Nernst equation
  "t76-04": (x,y)=>1000*(x/1000)/(y*2), // Molar and equivalent conductivity
  "t76-20": (x,y)=>x*y/96500*108, // Electrolytic cells and Faraday's laws
  "n-electro-02": (x,y)=>(.001*x)*2/y*1000, // Electrolyte conductance
  "n-electro-09": (x,y)=>x-(-y), // Galvanic EMF measurement
  "n-electro-11": (x,y)=>-(x*96500*y)/1000, // Cell potential and Gibbs energy change
  "t75-01": (x,y)=>y**2*x, // Reaction rates and rate laws
  "t75-11": (x,y)=>x*1e6/exp(y), // Temperature dependence of rate constants
  "n-rate-06": (x,y)=>x-10*y/1000, // Zero and first order differential and integrated rate laws
  "n-rate-07": (x,y)=>x*.5**y, // Zero and first order characteristics and half-lives
  "n-rate-09": (x,y)=>8.314*x/(y*.0001)/1000, // Activation energy calculations
  "t82-10": (x,y)=>(x*.001)/(.01*y*.001), // Complex stability
  "t93-03": (x,y)=>100*(1-100/(100+x*y)), // Differential extraction
  "t93-04": (x,y)=>x/y, // Chromatography
  "n-chemlab-07": (x,y)=>-(420*x)/(.001*y)/1000, // Enthalpy of solution of copper sulphate
  "n-chemlab-08": (x,y)=>57000*(x*.001)/y, // Neutralisation enthalpy of a strong acid and strong base
  "n-chemlab-10": (x,y)=>.5*(x*.001)*(y*.001)*1e6, // Kinetics of iodide with hydrogen peroxide at room temperature
  "t69-01": (x,y)=>x*.08206*300/y, // Gas laws and the ideal gas equation
  "t69-02": (x,y)=>y*x, // Dalton's law of partial pressures
  "t69-04": (x,y)=>x*y**2/3/1000, // Kinetic molecular theory and kinetic gas equation
  "t69-05": (x,y)=>sqrt(3*8.314*x/(y/1000)), // Kinetic energy and molecular speeds
  "t69-08": (x,y)=>25/(y-.04)-x/(y*y), // Van der Waals equation
  "mole": (x,y)=>x*(y/100)/100*44, // Mole concept
  "structure": (x,y)=>13.6*(x/y)**2, // Atomic structure
  "enthalpy": (x,y)=>x+2*8.314*y/1000, // Chemical thermodynamics
  "solution": (x,y)=>2*.52*(x/1000)/(y/1000), // Solutions
  "eq": (x,y)=>x*y*4, // Chemical equilibrium
  "ions": (x,y)=>3-log10(x-y), // Ionic equilibrium
  "redox": (x,y)=>x*y/.2, // Redox reactions
  "electro": (x,y)=>x*y*30*60/1000, // Electrochemistry
  "rate": (x,y)=>100-100/exp(.001*x*y), // Chemical kinetics
  "states": (x,y)=>2*3*y/(300*x), // Gases and liquids
};

export const referenceSteps={
  "em-t32-04": [0.2, 10],
  "measure": [10, 1],
  "n-measure-04": [0.2, 5],
  "n-measure-06": [0.02, 0.01],
  "motion": [0.2, 2],
  "t04-01": [10, 2],
  "t04-02": [12, 2],
  "t04-03": [5, 1],
  "t04-04": [4, 1],
  "t04-05": [4, 0.2],
  "t05-01": [3, 2],
  "t05-02": [4, 3],
  "n-motion-01": [5, 0.3],
  "n-motion-02": [2, 1],
  "n-motion-04": [1, 0.5],
  "n-motion-06": [5, 3],
  "n-motion-09": [3, 2],
  "t03-03": [2, 1],
  "t03-08": [3, 1],
  "n-motion-12": [10, 5],
  "t03-05": [20, 0.1],
  "n-motion-15": [2, 1],
  "n-motion-17": [0.2, 1],
  "forces": [12, 2],
  "t06-01": [10, 0.5],
  "t07-01": [2, 0.1],
  "t08-04": [20, 0.05],
  "n-forces-01": [5, 2],
  "n-forces-02": [100, 5],
  "n-forces-03": [30, 10],
  "n-forces-04": [6, 10],
  "n-forces-05": [3, 4],
  "n-forces-07": [100, 0.005],
  "t08-03": [0.5, 2],
  "n-forces-09": [3, 0.1],
  "work": [6, 2],
  "t09-01": [4, 2],
  "t09-02": [0.5, 3],
  "t09-03": [10, 0.5],
  "t10-02": [0.5, 2],
  "n-work-03": [5, 2],
  "n-work-05": [100, 2],
  "n-work-06": [2, 2],
  "n-work-07": [2, 3],
  "n-work-08": [0.5, 0.2],
  "spin": [2, 0.1],
  "t10-01": [1, 2],
  "t11-01": [2, 3],
  "t11-02": [3, 0.2],
  "t11-03": [10, 5],
  "t11-05": [10, 1],
  "t11-06": [1, 1],
  "n-spin-06": [0.2, 2],
  "n-spin-07": [1, 0.1],
  "n-spin-08": [10, 0.1],
  "n-spin-09": [1, 1],
  "n-spin-10": [5, 2],
  "gravity": [10, 1],
  "t18-02": [100, 2],
  "t18-03": [2, 0.1],
  "t18-04": [2, 1],
  "t18-05": [1, 2],
  "t18-06": [0.5, 1],
  "t18-01": [40, 5],
  "n-gravity-01": [100, 1],
  "n-gravity-06": [20, 2],
  "n-gravity-07": [100, 1],
  "elastic": [0.2, 1],
  "t14-01": [100, 2],
  "t14-02": [3, 1],
  "t14-03": [20, 0.2],
  "t14-04": [2, 0.2],
  "fluid": [5, 0.5],
  "t15-01": [200, 1],
  "t15-05": [20, 2],
  "t15-07": [0.2, 1],
  "t15-08": [5, 1],
  "t15-09": [5, 2],
  "t15-06": [200, 1],
  "n-fluid-03": [0.1, 0.5],
  "n-fluid-05": [1, 5],
  "n-fluid-08": [10, 0.5],
  "n-fluid-09": [10, 0.2],
  "heat": [0.2, 2],
  "t13-01": [1, 10],
  "t13-02": [20, 10],
  "t13-03": [0.1, 2],
  "n-heat-01": [200, 20],
  "n-heat-04": [10, 50],
  "n-heat-06": [0.1, 1],
  "therm": [100, 20],
  "t16-02": [300, 60],
  "t16-03": [50, 10],
  "t16-04": [20, 30],
  "n-therm-01": [10, 1],
  "n-therm-02": [30, 10],
  "n-therm-04": [0.5, 1],
  "gas": [0.1, 100],
  "n-gas-01": [50, 2],
  "n-gas-02": [40, 0.5],
  "n-gas-03": [0.5, 100],
  "n-gas-04": [100, 4],
  "n-gas-05": [0.2, 100],
  "n-gas-06": [1, 5],
  "n-gas-07": [0.5, 0.5],
  "n-gas-08": [10, 4],
  "shm": [2, 3],
  "t12-01": [2, 0.5],
  "t12-02": [20, 1],
  "t12-03": [0.2, 10],
  "t12-04": [10, 20],
  "n-shm-01": [10, 2],
  "n-shm-02": [5, 10],
  "n-shm-06": [0.2, 2],
  "wave": [2, 5],
  "t17-01": [20, 2],
  "t17-03": [1, 2],
  "t17-04": [80, 0.5],
  "t17-05": [80, 0.2],
  "n-wave-01": [2, 0.01],
  "t17-02": [100, 2],
  "n-wave-04": [3, 2],
  "n-wave-07": [1, 0.2],
  "n-wave-08": [1, 2],
  "field": [2, 100],
  "t20-01": [2, 3],
  "t20-02": [1, 2],
  "t20-03": [10, 0.5],
  "t20-04": [50, 2],
  "t20-05": [5, 10],
  "t20-07": [20, 0.2],
  "t20-08": [2, 0.1],
  "n-field-03": [2, 3],
  "n-field-06": [1, 0.5],
  "n-field-07": [1, 20],
  "potential": [5, 0.2],
  "t21-01": [1, 2],
  "t21-04": [2, 1],
  "n-potential-01": [2, 3],
  "n-potential-03": [1, 2],
  "t21-03": [10, 2],
  "n-potential-06": [1, 100],
  "cap": [2, 3],
  "t23-01": [10, 1],
  "t23-02": [3, 2],
  "t23-03": [4, 1],
  "t23-06": [100, 0.5],
  "t23-05": [2, 5],
  "n-cap-05": [2, 3],
  "current": [6, 2],
  "t22-01": [3, 2],
  "t22-02": [1, 0.5],
  "t22-04": [20, 10],
  "t22-07": [1, 1],
  "t22-06": [0.5, 2],
  "t22-08": [2, 10],
  "n-current-02": [100, 0.1],
  "n-current-03": [2, 1],
  "n-current-04": [30, 2],
  "n-current-05": [6, 3],
  "n-current-06": [0.2, 2],
  "n-current-08": [10, 10],
  "n-current-09": [0.2, 0.2],
  "n-current-13": [10, 2],
  "magnet": [0.2, 0.1],
  "t24-02": [2, 5],
  "t24-04": [200, 1],
  "t24-05": [2, 100],
  "t24-06": [100, 2],
  "t24-07": [3, 0.1],
  "t24-09": [1, 20],
  "t25-01": [0.5, 10],
  "t24-03": [5, 2],
  "n-magnet-04": [100, 50],
  "n-magnet-06": [2, 5],
  "n-magnet-08": [10, 2],
  "n-magnet-09": [2, 1],
  "n-magnet-10": [0.5, 20],
  "n-magnet-12": [2, 0.5],
  "n-magnet-13": [2, 5],
  "n-magnet-15": [0.01, 100],
  "induction": [0.2, 2],
  "t26-02": [10, 2],
  "t26-03": [20, 5],
  "t26-04": [20, 1],
  "t26-05": [10, 2],
  "t26-06": [5, 20],
  "n-induction-04": [10, 5],
  "ac": [20, 5],
  "t27-05": [10, 2],
  "t27-07": [20, 50],
  "t27-02": [20, 10],
  "n-ac-02": [1, 5],
  "n-ac-03": [20, 10],
  "n-ac-05": [40, 0.1],
  "n-ac-06": [50, 10],
  "em": [10, 2],
  "t28-01": [100, 0.1],
  "n-em-01": [0.1, 100],
  "n-em-03": [1, 2],
  "n-em-04": [0.5, 10],
  "n-em-06": [20, 2],
  "ray": [1, 2],
  "t29-01": [1, 0.5],
  "t29-02": [30, 5],
  "t29-03": [0.1, 0.6],
  "t29-04": [8, 3],
  "t29-05": [2.5, 0.5],
  "t29-06": [5, 0.6],
  "t29-07": [10, 0.6],
  "n-ray-01": [0.02, 1],
  "n-ray-07": [2, 0.5],
  "n-ray-08": [5, 1],
  "n-ray-10": [5, 1],
  "n-ray-11": [40, 2],
  "optwave": [1, 100],
  "t30-01": [50, 1],
  "t30-02": [2, 1],
  "t30-09": [0.6, 2],
  "n-optwave-02": [500, 100],
  "n-optwave-04": [1, 0.2],
  "n-optwave-05": [1, 0.05],
  "n-optwave-07": [20, 0.1],
  "dual": [100, 100],
  "t31-01": [10, 100],
  "t31-02": [2, 0.1],
  "n-dual-03": [2, 3],
  "n-dual-04": [5, 1],
  "n-dual-05": [1, 2],
  "atom": [1, 10],
  "t32-02": [1, 10],
  "t32-04": [100, 0.02],
  "n-atom-01": [10, 0.2],
  "n-atom-02": [1, 1],
  "n-atom-03": [2, 2],
  "nucleus": [20, 1],
  "t33-01": [20, 10],
  "t33-02": [100, 1],
  "n-nucleus-02": [0.01, 10],
  "n-nucleus-03": [40, 20],
  "n-nucleus-04": [100, 0.1],
  "devices": [2, 1],
  "t34-02": [5, 2],
  "n-devices-01": [2, 0.05],
  "n-devices-03": [90, 10],
  "n-devices-04": [4, 1],
  "lengthlab": [5, 0.02],
  "t19-01": [10, 1],
  "t19-02": [0.5, 5],
  "mechlab": [0.2, 0.5],
  "n-mechlab-01": [5, 1],
  "n-mechlab-02": [5, 4],
  "n-mechlab-03": [20, 0.1],
  "n-mechlab-04": [0.05, 5],
  "n-mechlab-05": [0.1, 1],
  "thermallab": [10, 20],
  "n-thermallab-01": [1, 1],
  "n-thermallab-02": [20, 1],
  "electriclab": [2, 10],
  "n-electriclab-01": [1, 0.1],
  "n-electriclab-02": [1, 20],
  "n-electriclab-03": [1000, 10],
  "lightlab": [10, 5],
  "n-lightlab-01": [10, 2],
  "n-lightlab-02": [10, 5],
  "n-lightlab-03": [2, 1],
  "diodelab": [0.1, 1],
  "n-diodelab-01": [5, 1],
  "n-diodelab-02": [5, 1],
  "t67-06": [2, 10],
  "t67-09": [2, 3],
  "t67-11": [5, 20],
  "t67-13": [1, 10],
  "t67-14": [0.1, 10],
  "t74-02": [0.02, 50],
  "n-structure-01": [40, 0.35],
  "n-structure-04": [1, 1],
  "n-structure-05": [1, 1],
  "n-structure-06": [1, 1],
  "t78-01": [95, 35],
  "t78-08": [0.1, 0.5],
  "t78-13": [140, 60],
  "t70-03": [0.5, 0.25],
  "t70-04": [50, 12],
  "t70-05": [10, 5],
  "t70-10": [12, 3],
  "t70-14": [15, 10],
  "n-enthalpy-06": [50, 10],
  "n-enthalpy-09": [2, 8],
  "n-enthalpy-10": [137, 93],
  "n-enthalpy-14": [100, 1],
  "t74-08": [30, 0.5],
  "n-solution-02": [10, 0.1],
  "n-solution-05": [0.1, 2],
  "n-solution-06": [0.8, 0.02],
  "n-solution-07": [2, 100],
  "n-solution-08": [1, 0.05],
  "t72-03": [0.5, 2],
  "t72-07": [5, 1],
  "t72-08": [2, 1],
  "t72-02": [0.1, 0.2],
  "t72-04": [0.1, 0.2],
  "n-eq-03": [0.2, 200],
  "n-eq-05": [0.01, 100],
  "t73-03": [0.5, 1],
  "t73-04": [0.2, 50],
  "t73-05": [0.02, 1],
  "t73-07": [2, 1],
  "t73-10": [1, 2],
  "n-ions-07": [1, 0.02],
  "t76-03": [0.2, 50],
  "t76-05": [1, 0.05],
  "t76-06": [20, 10],
  "t76-16": [0.2, 1],
  "t76-04": [2, 0.02],
  "t76-20": [0.5, 193],
  "n-electro-02": [5, 0.25],
  "n-electro-09": [0.12, 0.08],
  "n-electro-11": [1, 0.15],
  "t75-01": [0.1, 0.1],
  "t75-11": [2, 2],
  "n-rate-06": [0.1, 1],
  "n-rate-07": [10, 1],
  "n-rate-09": [0.5, 1],
  "t82-10": [2, 1],
  "t93-03": [1, 10],
  "t93-04": [0.4, 2],
  "n-chemlab-07": [0.5, 10],
  "n-chemlab-08": [10, 100],
  "n-chemlab-10": [2, 3],
  "t69-01": [0.2, 3],
  "t69-02": [2, 0.1],
  "t69-04": [0.2, 100],
  "t69-05": [100, 10],
  "t69-08": [0.5, 0.5],
  "mole": [5, 10],
  "structure": [1, 1],
  "enthalpy": [5, 100],
  "solution": [2, 60],
  "eq": [0.1, 0.05],
  "ions": [8, 2],
  "redox": [0.5, 1],
  "electro": [0.2, 0.5],
  "rate": [2, 20],
  "states": [1, 100]
};
