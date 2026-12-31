// Each row specifies the setting, input and output labels, two scale steps,
// a calculator in the displayed units, and the reasoning used for feedback.
// Only positive inputs in [2, 7] times each step are sampled.
const {sqrt, PI:pi}=Math;
export const physicsModels = {
  "em-t32-04": [
    "A soft X-ray wave travels in vacuum at 3 × 10⁸ m/s.",
    "wavelength nm", "number of wave cycles", "elapsed time in attoseconds", 0.2, 10,
    (x,y) => x*y*10/3, "Each cycle takes λ/c. Multiply by y and convert seconds to 10⁻¹⁸ s units."],
  "measure": [
    "A rectangular plate is measured with a ruler.",
    "length mm", "width cm", "area cm²", 10, 1,
    (x,y) => x*y/10, "Convert millimetres to centimetres before multiplying. A = (x/10)y."],
  "n-measure-04": [
    "A positive vernier has y divisions spanning y − 1 main divisions.",
    "main division mm", "vernier division count", "least count mm", 0.2, 5,
    (x,y) => x/y, "One vernier division is x(y−1)/y. The difference from a main division is x/y."],
  "n-measure-06": [
    "Two independent lengths are added. Each has a stated absolute error bound.",
    "first bound mm", "second bound mm", "worst absolute error mm", 0.02, 0.01,
    (x,y) => x+y, "Both errors can point the same way. The largest possible magnitude is x + y."],
  "motion": [
    "A runner starts from rest, accelerating uniformly along a straight track.",
    "acceleration m/s²", "duration s", "distance m", 0.2, 2,
    (x,y) => x*y*y/2, "Mean speed is half the final speed. Hence s = xy²/2."],
  "t04-01": [
    "A walker travels east, then turns back west along the same line. East is positive.",
    "eastward distance m", "westward distance m", "displacement m", 10, 2,
    (x,y) => x-y, "Displacement uses signed changes in position. The westward segment subtracts, giving x − y."],
  "t04-02": [
    "A skater moves north at constant speed.",
    "distance m", "elapsed time s", "northward velocity m/s", 12, 2,
    (x,y) => x/y, "With no reversal, northward displacement equals distance. Divide x by y."],
  "t04-03": [
    "A car starts at 5 m/s and speeds up uniformly on a straight road.",
    "final speed m/s", "duration s", "acceleration m/s²", 5, 1,
    (x,y) => (x-5)/y, "Acceleration is the velocity change per second, (x − 5)/y."],
  "t04-04": [
    "A straight velocity–time graph rises from 4 m/s to a higher positive velocity.",
    "final velocity m/s", "time span s", "displacement m", 4, 1,
    (x,y) => (x+4)*y/2, "The area under the graph is a trapezium. Its area is (4 + x)y/2."],
  "t04-05": [
    "A train brakes uniformly to rest.",
    "initial speed m/s", "deceleration magnitude m/s²", "stopping distance m", 4, 0.2,
    (x,y) => x*x/(2*y), "Put final speed zero in v² = u² + 2as. Braking gives s = x²/(2y)."],
  "t05-01": [
    "A ball is launched from level ground and lands at the same height. Ignore drag. Use g = 10 m/s².",
    "horizontal speed m/s", "initial upward speed m/s", "range m", 3, 2,
    (x,y) => x*y/5, "Flight time is twice the time to the apex, 2y/g. Range is 2xy/g."],
  "t05-02": [
    "Two trains run directly toward each other on parallel tracks.",
    "first speed m/s", "second speed m/s", "closing speed m/s", 4, 3,
    (x,y) => x+y, "The signed velocities are opposite. Relative speed is the sum x + y."],
  "n-motion-01": [
    "A passenger walks toward the rear of a train that moves east. The track is straight.",
    "train speed m/s", "walking speed relative to train m/s", "eastward ground speed m/s", 5, 0.3,
    (x,y) => x-y, "Add velocities in the ground frame. Walking west contributes −y, giving x − y."],
  "n-motion-02": [
    "A cart starts at coordinate +8 m and moves uniformly to the right.",
    "velocity m/s", "time s", "final coordinate m", 2, 1,
    (x,y) => 8+x*y, "Add the displacement to the initial coordinate. Position = 8 + xy."],
  "n-motion-04": [
    "A trolley moves at constant speed for 3 s and then accelerates uniformly for another 2 s in the same direction.",
    "initial speed m/s", "acceleration m/s²", "total distance m", 1, 0.5,
    (x,y) => 5*x+2*y, "The first segment gives 3x. The next gives 2x + y(2²)/2. Add them."],
  "n-motion-06": [
    "A rider covers two equal distances at constant speeds without stopping.",
    "first speed km/h", "second speed km/h", "average speed km/h", 5, 3,
    (x,y) => 2*x*y/(x+y), "For equal distances d, total time is d/x + d/y. Divide 2d by this time to obtain 2xy/(x+y)."],
  "n-motion-09": [
    "A boat moves with perpendicular east and north velocity components.",
    "east component m/s", "north component m/s", "scalar speed m/s", 3, 2,
    (x,y) => Math.hypot(x,y), "Speed is the magnitude of velocity, √(x² + y²)."],
  "t03-03": [
    "Two pulls act at 60° to each other.",
    "first force N", "second force N", "resultant magnitude N", 2, 1,
    (x,y) => sqrt(x*x+y*y+x*y), "Square the vector sum. The cross term is 2xy cos 60° = xy, so take √(x² + y² + xy)."],
  "t03-08": [
    "A constant force makes an angle of 60° with a straight displacement.",
    "force N", "displacement m", "work J", 3, 1,
    (x,y) => x*y/2, "Work is the scalar product. W = xy cos 60° = xy/2."],
  "n-motion-12": [
    "The angle from a lever arm to a force is 30°.",
    "arm length cm", "force N", "cross product magnitude N·m", 10, 5,
    (x,y) => x*y/200, "The magnitude is rF sin 30°. Convert cm to m to obtain xy/200."],
  "t03-05": [
    "A cable pulls upward at an angle above the horizontal.",
    "tension N", "sine of angle", "vertical component N", 20, 0.1,
    (x,y) => x*y, "Projection on the vertical unit vector gives tension times sine, xy."],
  "n-motion-15": [
    "A drone moves with constant perpendicular velocity components for 5 s.",
    "east velocity m/s", "north velocity m/s", "displacement magnitude m", 2, 1,
    (x,y) => 5*Math.hypot(x,y), "The changes in position are 5x and 5y. Their resultant is 5√(x² + y²)."],
  "n-motion-17": [
    "A point rotates uniformly in a circle.",
    "radius m", "angular speed rad/s", "centripetal acceleration m/s²", 0.2, 1,
    (x,y) => x*y*y, "Velocity continually changes direction. Its radial rate of change is ω²r = xy²."],
  "forces": [
    "A horizontal pull accelerates a crate on a smooth floor.",
    "pull N", "mass kg", "acceleration m/s²", 12, 2,
    (x,y) => x/y, "Weight and normal reaction balance. The horizontal resultant is x, so a = x/y."],
  "t06-01": [
    "A lift accelerates upward. Use g = 10 m/s².",
    "passenger mass kg", "upward acceleration m/s²", "scale reading N", 10, 0.5,
    (x,y) => x*(10+y), "The upward normal force must exceed weight by ma. N = x(10 + y)."],
  "t07-01": [
    "A block remains on a level table as the horizontal pull slowly increases. Use g = 10 m/s².",
    "mass kg", "coefficient of static friction", "pull at impending slip N", 2, 0.1,
    (x,y) => 10*x*y, "At impending slip friction reaches μsN. With no vertical pull N = 10x, giving 10xy."],
  "t08-04": [
    "A car follows a frictionless banked circular road at its design speed. Take g = 10 m/s².",
    "bend radius m", "tangent of bank angle", "design speed m/s", 20, 0.05,
    (x,y) => sqrt(10*x*y), "Dividing the radial and vertical force equations gives tan θ = v²/(rg). Thus v = √(10xy)."],
  "n-forces-01": [
    "A loaded sled glides at constant velocity despite a steady backward drag and a separate backward rope force.",
    "drag N", "backward rope force N", "required forward pull N", 5, 2,
    (x,y) => x+y, "No acceleration means zero net force. The forward pull must cancel both backward forces, x + y."],
  "n-forces-02": [
    "A force pulse rises linearly from zero to a peak and falls linearly to zero with fixed direction.",
    "peak force N", "pulse duration ms", "impulse N·s", 100, 5,
    (x,y) => x*y/2000, "Impulse is the triangular area under the force–time graph, x(y/1000)/2."],
  "n-forces-03": [
    "On smooth ice one skater pushes another. The push is the only horizontal force on each.",
    "force exerted by first skater N", "first skater mass kg", "first skater acceleration magnitude m/s²", 30, 10,
    (x,y) => x/y, "The other skater exerts an equal opposite force on the first. Its magnitude divided by the first mass gives x/y."],
  "n-forces-04": [
    "A stationary raft releases a package horizontally. External horizontal impulse is negligible.",
    "package momentum magnitude kg·m/s", "remaining raft mass kg", "recoil speed m/s", 6, 10,
    (x,y) => x/y, "Initial momentum is zero. The raft must acquire momentum of magnitude x, so its speed is x/y."],
  "n-forces-05": [
    "A knot is held still by one horizontal, one vertical and one diagonal string.",
    "horizontal tension N", "vertical tension N", "diagonal tension N", 3, 4,
    (x,y) => Math.hypot(x,y), "The diagonal pull balances the vector sum of two perpendicular tensions. Its magnitude is √(x² + y²)."],
  "n-forces-07": [
    "A trolley is towed horizontally on level ground at constant speed. Ignore drag. Model rolling resistance as a constant fraction of normal load.",
    "normal load N", "rolling resistance coefficient", "towing force N", 100, 0.005,
    (x,y) => x*y, "The tow balances rolling resistance, which by definition is xy."],
  "t08-03": [
    "A small body moves uniformly around a circle of radius 2 m.",
    "mass kg", "speed m/s", "inward net force N", 0.5, 2,
    (x,y) => x*y*y/2, "The radial acceleration is v²/r, so the inward net force is xy²/2."],
  "n-forces-09": [
    "A vehicle is just able to turn on a flat road. Use g = 10 m/s².",
    "speed m/s", "static friction coefficient", "minimum turn radius m", 3, 0.1,
    (x,y) => x*x/(10*y), "Static friction supplies mv²/r up to μmg. At the limiting turn, r = x²/(10y)."],
  "work": [
    "A constant horizontal force pulls a box across a rough floor against 5 N of friction.",
    "pull N", "distance m", "net work J", 6, 2,
    (x,y) => (x-5)*y, "Gravity and normal force do no work. Net horizontal force is x − 5, so net work is (x − 5)y."],
  "t09-01": [
    "Along a straight track a force pointing forward increases linearly with distance from 2 N to a larger value.",
    "final force N", "distance m", "work J", 4, 2,
    (x,y) => (x+2)*y/2, "Average the endpoints of the linear force graph. The area is (2 + x)y/2."],
  "t09-02": [
    "A stone moves at height 5 m above the zero of potential. Use g = 10 m/s².",
    "mass kg", "speed m/s", "mechanical energy J", 0.5, 3,
    (x,y) => x*(50+y*y/2), "Add mgh and mv²/2. The total is x(50 + y²/2)."],
  "t09-03": [
    "A hoist lifts a load steadily up a vertical shaft. Ignore losses. Take g = 10 m/s².",
    "mass kg", "speed m/s", "mechanical power W", 10, 0.5,
    (x,y) => 10*x*y, "The lifting force is mg. Power at constant speed is force times speed, 10xy."],
  "t10-02": [
    "A moving cart sticks to a stationary cart of equal mass. The horizontal track is smooth.",
    "mass of each cart kg", "initial speed m/s", "kinetic energy lost J", 0.5, 2,
    (x,y) => x*y*y/4, "Momentum conservation gives common speed y/2. Subtract the final kinetic energy xy²/4 from xy²/2."],
  "n-work-03": [
    "A 2 kg object initially at rest is acted on by a constant net force along its displacement.",
    "force N", "distance m", "final speed m/s", 5, 2,
    (x,y) => sqrt(x*y), "The work xy equals the gain in kinetic energy. For 2 kg the latter is v², giving √(xy)."],
  "n-work-05": [
    "An ideal spring is compressed from natural length.",
    "spring constant N/m", "compression cm", "stored energy J", 100, 2,
    (x,y) => x*y*y/20000, "Spring force grows linearly. Its work magnitude is kΔl²/2 using Δl = y/100 m."],
  "n-work-06": [
    "A bead moves down a smooth track from a nonzero initial speed. Use g = 10 m/s².",
    "vertical drop m", "initial speed m/s", "final speed m/s", 2, 2,
    (x,y) => sqrt(20*x+y*y), "Gravitational potential lost becomes extra kinetic energy. Final speed is √(20x + y²)."],
  "n-work-07": [
    "A block slides round a closed horizontal path with a constant opposing friction force.",
    "friction N", "path length m", "energy dissipated J", 2, 3,
    (x,y) => x*y, "Conservative forces do zero net work round a loop. Friction does −xy work, dissipating xy."],
  "n-work-08": [
    "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Assume a light inextensible string, a fixed pivot, no drag and g = 10 m/s².",
    "radius m", "mass kg", "kinetic energy at the bottom J", 0.5, 0.2,
    (x,y) => 25*x*y, "At the top v² = gr. Dropping 2r adds 2mgr, so bottom kinetic energy is 5mgr/2 = 25xy."],
  "spin": [
    "A uniform solid disc spins about its symmetry axis.",
    "mass kg", "radius m", "moment of inertia kg·m²", 2, 0.1,
    (x,y) => x*y*y/2, "For a solid disc the mean squared radius is R²/2. Thus I = xy²/2."],
  "t10-01": [
    "A 2 kg mass at the origin and a second point mass lie on the positive axis.",
    "second mass kg", "separation m", "centre of mass coordinate m", 1, 2,
    (x,y) => x*y/(2+x), "Divide the mass-weighted position sum xy by total mass 2 + x."],
  "t11-01": [
    "A wheel turns at a steady angular speed.",
    "angular speed rad/s", "duration s", "angle swept rad", 2, 3,
    (x,y) => x*y, "Integrating a constant angular speed gives θ = xy."],
  "t11-02": [
    "A thin uniform rod rotates about a perpendicular axis through one end.",
    "mass kg", "length m", "moment of inertia kg·m²", 3, 0.2,
    (x,y) => x*y*y/3, "For an end axis, averaging distance squared along the rod gives L²/3. Hence I = xy²/3."],
  "t11-03": [
    "A spanner is pulled at 30° to its handle.",
    "force N", "handle length cm", "torque magnitude N·m", 10, 5,
    (x,y) => x*y/200, "The perpendicular distance is half the handle length. Convert cm to m and multiply by force."],
  "t11-05": [
    "A fixed-axis flywheel starts from rest under constant torque for 3 s.",
    "torque N·m", "inertia kg·m²", "final angular speed rad/s", 10, 1,
    (x,y) => 3*x/y, "Angular acceleration is torque divided by inertia. Multiply x/y by 3 s."],
  "t11-06": [
    "A skater reduces an initial moment of inertia of 10 kg·m² without external torque.",
    "initial angular speed rad/s", "final inertia kg·m²", "final angular speed rad/s", 1, 1,
    (x,y) => 10*x/y, "Angular momentum is conserved. The final speed is initial angular momentum 10x divided by y."],
  "n-spin-06": [
    "A rotor has measured inertia about a shaft.",
    "moment of inertia kg·m²", "mass kg", "radius of gyration m", 0.2, 2,
    (x,y) => sqrt(x/y), "An equivalent point mass obeys I = Mk². Take the positive root of x/y."],
  "n-spin-07": [
    "A thin ring turns about a tangent perpendicular to its plane.",
    "mass kg", "radius m", "inertia about tangent kg·m²", 1, 0.1,
    (x,y) => 2*x*y*y, "Add the parallel-axis term MR² to central inertia MR². This gives 2xy²."],
  "n-spin-08": [
    "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both forces point downwards on opposite sides.",
    "load N", "load arm m", "balancing force N", 10, 0.1,
    (x,y) => 2*x*y, "Equal opposing moments give F × 0.5 = xy."],
  "n-spin-09": [
    "A wheel starts at 2 rad/s and speeds up at constant angular acceleration.",
    "angular acceleration rad/s²", "duration s", "angular displacement rad", 1, 1,
    (x,y) => 2*y+x*y*y/2, "For constant acceleration θ = ω₀t + αt²/2 = 2y + xy²/2."],
  "n-spin-10": [
    "A wheel rolls without slipping along a level road.",
    "radius cm", "angular speed rad/s", "centre speed m/s", 5, 2,
    (x,y) => x*y/100, "The contact point is instantaneously at rest. Centre speed is ωR with R in metres."],
  "gravity": [
    "A small body stands on a spherical planet. Ignore rotation.",
    "planet GM in 10¹² m³/s²", "radius in 10⁶ m", "surface gravity m/s²", 10, 1,
    (x,y) => x/y**2, "Surface gravity is GM/R². The factors of 10¹² cancel."],
  "t18-02": [
    "Potential is zero at infinity. A test body is outside an isolated sphere.",
    "potential magnitude J/kg", "test mass kg", "energy to reach infinity from rest with zero final speed J", 100, 2,
    (x,y) => x*y, "Initial potential energy is −xy, so the required increase is xy."],
  "t18-03": [
    "A planet has uniform density. A probe lies below its surface.",
    "surface gravity m/s²", "radial distance as fraction of planet radius", "local gravity m/s²", 2, 0.1,
    (x,y) => x*y, "Enclosed mass scales as r³. Dividing by r² leaves a linear dependence on radius, giving xy."],
  "t18-04": [
    "A body escapes a nonrotating planet from its surface. Ignore air.",
    "surface gravity m/s²", "radius in 10⁶ m", "minimum launch speed km/s", 2, 1,
    (x,y) => sqrt(2*x*y), "Set launch kinetic energy equal to GMm/R and use GM = gR². Speed is √(2gR) in consistent units."],
  "t18-05": [
    "A satellite travels in a circular orbit.",
    "orbital speed km/s", "orbital radius in 1000 km", "centripetal acceleration m/s²", 1, 2,
    (x,y) => x*x/y, "Use v²/r. The velocity conversion squared cancels the radius conversion."],
  "t18-06": [
    "Two planets orbit the same star. The outer orbit has the larger semimajor axis.",
    "inner period years", "outer to inner semimajor axis ratio", "outer period years", 0.5, 1,
    (x,y) => x*y**1.5, "Kepler gives T² proportional to a³. Multiply x by y raised to 3/2."],
  "t18-01": [
    "A space probe is in a gravitational field.",
    "probe weight N", "mass kg", "field strength N/kg", 40, 5,
    (x,y) => x/y, "Gravitational field is force per unit test mass, x/y."],
  "n-gravity-01": [
    "Two spherical bodies attract in isolation. Use G = 6.67 × 10⁻¹¹ SI.",
    "product of masses kg²", "centre separation m", "force nN", 100, 1,
    (x,y) => 0.0667*x/y**2, "Newton gives Gm₁m₂/r². Multiply newtons by 10⁹ for nN."],
  "n-gravity-06": [
    "A small moon has a circular orbit about a much larger body.",
    "central GM in 10¹² m³/s²", "orbit radius in 10⁶ m", "orbital speed km/s", 20, 2,
    (x,y) => sqrt(x/y), "Balance gravity and centripetal force. Speed is √(GM/r), giving √(x/y) km/s."],
  "n-gravity-07": [
    "An orbiting satellite moves in a circle under gravity alone.",
    "mass kg", "orbital speed km/s", "magnitude of total energy MJ", 100, 1,
    (x,y) => x*y*y/2, "Potential energy is −mv² and kinetic energy is mv²/2. The magnitude of their sum is xy²/2 MJ."],
  "elastic": [
    "A loaded straight wire extends elastically.",
    "extension mm", "original length m", "strain in parts per million", 0.2, 1,
    (x,y) => 1000*x/y, "Divide extension in metres by length, then multiply by 10⁶."],
  "t14-01": [
    "A rod carries an axial load.",
    "load N", "area mm²", "tensile stress MPa", 100, 2,
    (x,y) => x/y, "Stress is load divided by area. One N/mm² equals one MPa."],
  "t14-02": [
    "A spring stays within its linear elastic limit.",
    "applied force N", "extension cm", "spring constant N/m", 3, 1,
    (x,y) => 100*x/y, "Hooke’s law gives k = F/Δl. Convert y to metres."],
  "t14-03": [
    "A stress–strain graph is linear through the origin.",
    "slope GPa", "strain in thousandths", "stress MPa", 20, 0.2,
    (x,y) => x*y, "Multiply the slope by strain. GPa times 10⁻³ gives MPa."],
  "t14-04": [
    "A liquid is compressed slightly at fixed temperature.",
    "pressure rise MPa", "fractional volume decrease in thousandths", "bulk modulus GPa", 2, 0.2,
    (x,y) => x/y, "Bulk modulus is pressure rise divided by fractional contraction, giving x/y GPa."],
  "fluid": [
    "A constant density liquid flows steadily through a narrow pipe.",
    "cross section cm²", "mean speed m/s", "flow rate L/s", 5, 0.5,
    (x,y) => x*y/10, "Volume flow is area times speed. Multiply by 10⁻⁴ then by 1000."],
  "t15-01": [
    "An open tank holds a uniform liquid. Use g = 10 m/s².",
    "density kg/m³", "depth m", "gauge pressure kPa", 200, 1,
    (x,y) => x*y/100, "The column contributes ρgh. Divide pascals by 1000 for kPa."],
  "t15-05": [
    "An ideal hydraulic press has pistons at equal height.",
    "input force N", "output to input area ratio", "output force N", 20, 2,
    (x,y) => x*y, "Equal pressure on the two pistons gives an output force xy."],
  "t15-07": [
    "An incompressible stream passes through a narrowing pipe.",
    "upstream speed m/s", "inlet to outlet area ratio", "outlet speed m/s", 0.2, 1,
    (x,y) => x*y, "Mass continuity gives A₁v₁ = A₂v₂. Thus v₂ = xy."],
  "t15-08": [
    "Ideal water of density 1000 kg/m³ accelerates in a horizontal pipe.",
    "outlet speed m/s", "inlet speed m/s", "pressure drop kPa", 5, 1,
    (x,y) => (x*x-y*y)/2, "Bernoulli gives ΔP = ρ(v₂² − v₁²)/2. In kPa this is (x² − y²)/2."],
  "t15-09": [
    "A soap film has two faces. Surface tension is constant.",
    "tension mN/m", "area added to one face cm²", "work μJ", 5, 2,
    (x,y) => x*y/5, "Creating two faces costs 2γΔA. Convert mN and cm² before expressing work in μJ."],
  "t15-06": [
    "A rigid object is fully immersed in a liquid. Take g = 10 m/s².",
    "liquid density kg/m³", "displaced volume L", "buoyant force N", 200, 1,
    (x,y) => x*y/100, "Upthrust equals displaced weight, ρgV with V in cubic metres."],
  "n-fluid-03": [
    "A small sphere settles slowly in a viscous fluid. Density excess is 900 kg/m³ and g = 10 m/s². Assume Stokes flow.",
    "radius mm", "viscosity Pa·s", "terminal speed mm/s", 0.1, 0.5,
    (x,y) => 2*x*x/y, "At steady fall Stokes drag balances excess weight. Use 2Δρgr²/(9η), giving 2x²/y mm/s."],
  "n-fluid-05": [
    "A pipe experiment uses critical Reynolds number 2000 and density 1000 kg/m³.",
    "viscosity mPa·s", "pipe diameter mm", "critical mean speed m/s", 1, 5,
    (x,y) => 2*x/y, "Set ρvD/η = 2000. Both milli prefixes cancel to give v = 2x/y."],
  "n-fluid-08": [
    "A spherical liquid drop has one interface with air.",
    "surface tension mN/m", "radius mm", "excess pressure Pa", 10, 0.5,
    (x,y) => 2*x/y, "For a single spherical surface ΔP = 2γ/r. Both milli prefixes cancel."],
  "n-fluid-09": [
    "A wetting liquid of density 1000 kg/m³ rises in a capillary at zero contact angle. Use g = 10 m/s².",
    "surface tension mN/m", "tube radius mm", "rise mm", 10, 0.2,
    (x,y) => 0.2*x/y, "Set upward surface force equal to column weight. h = 2γ/(ρgr), or 0.2x/y mm."],
  "heat": [
    "A vessel with negligible heat capacity contains water. Use specific heat 4200 J/(kg K).",
    "mass kg", "temperature rise K", "heat supplied kJ", 0.2, 2,
    (x,y) => 4.2*x*y, "No phase change occurs. Q = mcΔT = 4.2xy kJ."],
  "t13-01": [
    "A freely expanding rod has linear expansion coefficient 20 × 10⁻⁶/K.",
    "length m", "temperature rise K", "extension mm", 1, 10,
    (x,y) => 0.02*x*y, "Use ΔL = αLΔT and convert metres to millimetres."],
  "t13-02": [
    "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup and heat loss. Use constant specific heat and 0 °C = 273.15 K.",
    "hot mass g", "cold mass g", "final temperature in K", 20, 10,
    (x,y) => (80*x+20*y)/(x+y)+273.15, "Energy balance gives (80x + 20y)/(x + y) in °C. Add 273.15 for the absolute temperature in K."],
  "t13-03": [
    "A slab has area 1 m² and faces held 20 K apart at steady state.",
    "conductivity W/(m K)", "thickness cm", "heat flow W", 0.1, 2,
    (x,y) => 2000*x/y, "The conduction rate is kAΔT/L. Convert thickness to metres."],
  "n-heat-01": [
    "A solid absorbs heat with no change of state.",
    "energy J", "heat capacity J/K", "temperature increase K", 200, 20,
    (x,y) => x/y, "Heat capacity is energy per temperature increment. Divide x by y."],
  "n-heat-04": [
    "A substance melts at constant temperature.",
    "mass g", "specific latent heat kJ/kg", "latent heat absorbed J", 10, 50,
    (x,y) => x*y, "The mass in kg multiplies latent heat in J/kg. The conversion factors cancel."],
  "n-heat-06": [
    "A black surface radiates into cold space. Use σ = 5.67 × 10⁻⁸ SI.",
    "area m²", "temperature in hundreds of kelvin", "emitted power W", 0.1, 1,
    (x,y) => 5.67*x*y**4, "Stefan’s law gives σAT⁴. Raising 100 to the fourth cancels the 10⁻⁸ factor."],
  "therm": [
    "A gas completes a cycle absorbing and rejecting heat at different stages.",
    "heat absorbed J", "heat rejected J", "net work by gas J", 100, 20,
    (x,y) => x-y, "A cycle restores internal energy. Net work equals net heat x − y."],
  "t16-02": [
    "A reversible engine works between two reservoirs.",
    "hot temperature K", "cold temperature K", "efficiency percent", 300, 60,
    (x,y) => 100*(1-y/x), "Reversibility gives Qc/Qh = Tc/Th. Efficiency is 100(1 − y/x) percent."],
  "t16-03": [
    "A gas receives heat while doing expansion work.",
    "heat received J", "work by gas J", "increase in internal energy J", 50, 10,
    (x,y) => x-y, "Take work done by the gas as positive. The first law gives ΔU = x − y."],
  "t16-04": [
    "A cyclic heat engine delivers work while rejecting heat to a sink.",
    "work delivered J", "heat rejected J", "efficiency percent", 20, 30,
    (x,y) => 100*x/(x+y), "Input heat is x + y. The useful fraction is x/(x + y), below unity for positive rejected heat."],
  "n-therm-01": [
    "A linear thermometer has a reading of 10 divisions at 0 °C (273.15 K) and is in equilibrium with a bath.",
    "observed reading divisions", "sensitivity divisions per °C", "absolute bath temperature K", 10, 1,
    (x,y) => (x-10)/y+273.15, "At equilibrium both temperatures agree. Subtract 10 divisions, divide by sensitivity to get °C, then add 273.15 for K."],
  "n-therm-02": [
    "A gas is compressed and receives heat simultaneously.",
    "heat added J", "work on gas J", "increase of internal energy J", 30, 10,
    (x,y) => x+y, "Both transfers add energy, giving ΔU = x + y."],
  "n-therm-04": [
    "An ideal gas expands reversibly at constant temperature. Take R = 8.31 J/(mol K) and T = 300 K.",
    "amount mol", "final to initial volume ratio", "work by gas J", 0.5, 1,
    (x,y) => 2493*x*Math.log(y), "Integrate nRT/V between the two volumes to obtain 2493x ln(y)."],
  "gas": [
    "An ideal gas sample has fixed volume 8.31 L. Use R = 8.31 J/(mol K).",
    "amount mol", "temperature K", "pressure kPa", 0.1, 100,
    (x,y) => x*y, "From PV = nRT, pressure in kPa is nRT divided by volume in litres."],
  "n-gas-01": [
    "An ideal gas is held at 300 K. Use R = 8.31 J/(mol K).",
    "pressure kPa", "volume L", "amount mol", 50, 2,
    (x,y) => x*y/2493, "One kPa·L equals one joule. Divide PV by RT to obtain xy/2493."],
  "n-gas-02": [
    "A piston compresses gas against a constant external pressure.",
    "pressure kPa", "volume decrease L", "work on gas J", 40, 0.5,
    (x,y) => x*y, "Compression work is external pressure times volume lost. One kPa·L is one joule."],
  "n-gas-03": [
    "An ideal gas has isotropic molecular motion.",
    "density kg/m³", "rms speed m/s", "pressure kPa", 0.5, 100,
    (x,y) => x*y*y/3000, "One third of the mean square speed lies along a given axis. P = ρv²rms/3 in Pa."],
  "n-gas-04": [
    "An ideal gas has molar mass expressed in grams per mole. Take R = 8.31 SI.",
    "temperature K", "molar mass g/mol", "rms speed m/s", 100, 4,
    (x,y) => sqrt(24930*x/y), "Use √(3RT/M) with M in kg/mol. Substitution gives √(24930x/y)."],
  "n-gas-05": [
    "A rigid diatomic ideal gas has three active translational and two rotational modes. Use R = 8.31 SI.",
    "amount mol", "temperature K", "thermal internal energy J", 0.2, 100,
    (x,y) => 2.5*8.31*x*y, "Each quadratic mode contributes nRT/2. Five modes give 5nRT/2."],
  "n-gas-06": [
    "A monatomic ideal gas is heated at fixed pressure. Use R = 8.31 SI.",
    "amount mol", "temperature rise K", "heat supplied J", 1, 5,
    (x,y) => 2.5*8.31*x*y, "Three translational modes give Cv = 3R/2 per mole. Add R for Cp, giving Q = 5nRΔT/2."],
  "n-gas-07": [
    "A dilute gas follows the hard-sphere model.",
    "number density in 10²⁵ per m³", "collision diameter in 10⁻¹⁰ m", "mean free path nm", 0.5, 0.5,
    (x,y) => 1e4/(sqrt(2)*pi*x*y*y), "Use λ = 1/(√2 πnd²). Converting metres to nm leaves a numerator of 10⁴."],
  "n-gas-08": [
    "A pure gas sample has known molar mass. Take Avogadro’s constant as 6.02 × 10²³ per mole.",
    "mass g", "molar mass g/mol", "molecule count in 10²³", 10, 4,
    (x,y) => 6.02*x/y, "The amount is x/y moles. Multiply by 6.02 for the count in units of 10²³."],
  "shm": [
    "A particle executes simple harmonic motion.",
    "amplitude cm", "angular frequency rad/s", "maximum speed cm/s", 2, 3,
    (x,y) => x*y, "At equilibrium all oscillation energy is kinetic. Maximum speed is Aω = xy."],
  "t12-01": [
    "A displacement follows x₀ cos(ωt + φ).",
    "angular frequency rad/s", "elapsed time s", "unwrapped phase advance rad", 2, 0.5,
    (x,y) => x*y, "Subtract the initial phase φ. The phase advance is ωt."],
  "t12-02": [
    "A spring oscillator has negligible damping.",
    "spring stiffness N/m", "amplitude cm", "total energy mJ", 20, 1,
    (x,y) => 0.05*x*y*y, "At an extreme all energy is elastic. Convert kA²/2 to mJ."],
  "t12-03": [
    "A mass oscillates on a light spring without damping.",
    "mass kg", "stiffness N/m", "period s", 0.2, 10,
    (x,y) => 2*pi*sqrt(x/y), "Restoring acceleration is −k times displacement divided by mass. Thus T = 2π√(m/k)."],
  "t12-04": [
    "Two parallel springs support a block displaced by 5 cm from equilibrium.",
    "first stiffness N/m", "second stiffness N/m", "restoring force magnitude N", 10, 20,
    (x,y) => 0.05*(x+y), "Both springs move equally. Add their restoring forces to obtain 0.05(x + y)."],
  "n-shm-01": [
    "A sensor times complete periodic cycles.",
    "cycles counted", "elapsed time s", "frequency Hz", 10, 2,
    (x,y) => x/y, "Frequency is the number of cycles per second, x/y."],
  "n-shm-02": [
    "A signal is the sum of nonzero sine waves at f and 2f. Its fundamental frequency is f.",
    "f in Hz", "number of full fundamental periods", "elapsed time s", 5, 10,
    (x,y) => y/x, "Both waves repeat after 1/f and the lower frequency fixes the fundamental period. Multiply by y."],
  "n-shm-06": [
    "A light string pendulum swings through a small angle.",
    "length m", "local gravity m/s²", "period s", 0.2, 2,
    (x,y) => 2*pi*sqrt(x/y), "Linearising sin θ gives angular acceleration −gθ/L. Compare with SHM to get 2π√(L/g)."],
  "wave": [
    "A periodic ripple crosses a pond.",
    "frequency Hz", "wavelength cm", "wave speed m/s", 2, 5,
    (x,y) => x*y/100, "A crest travels one wavelength per period. Convert cm to metres and use fλ."],
  "t17-01": [
    "Transverse waves travel along a taut string.",
    "tension N", "linear density g/m", "wave speed m/s", 20, 2,
    (x,y) => sqrt(1000*x/y), "Speed is √(tension/linear density) with density in kg/m."],
  "t17-03": [
    "Two coherent waves of equal frequency and the same polarisation meet in phase.",
    "first amplitude cm", "second amplitude cm", "resultant amplitude cm", 1, 2,
    (x,y) => x+y, "The crests coincide, so the amplitudes add."],
  "t17-04": [
    "A short sound pulse reflects from a stationary cliff.",
    "sound speed m/s", "round trip time s", "cliff distance m", 80, 0.5,
    (x,y) => x*y/2, "The pulse covers twice the separation before returning. Divide xy by two."],
  "t17-05": [
    "An ideal pipe is closed at one end. Ignore end correction.",
    "wave speed m/s", "length m", "fundamental frequency Hz", 80, 0.2,
    (x,y) => x/(4*y), "The first resonance has a node and an antinode separated by λ/4. Hence f = x/(4y)."],
  "n-wave-01": [
    "A longitudinal sinusoidal wave passes through a medium.",
    "distance between successive compressions m", "period s", "propagation speed m/s", 2, 0.01,
    (x,y) => x/y, "Successive compressions are one wavelength apart. Wave speed is wavelength divided by period."],
  "t17-02": [
    "A progressive wave has phase kx − ωt.",
    "angular frequency rad/s", "wave number rad/m", "phase speed m/s", 100, 2,
    (x,y) => x/y, "Following a fixed phase gives kΔx = ωΔt. Divide angular frequency by wave number."],
  "n-wave-04": [
    "Two sinusoidal waves at the same frequency on the same string, polarised along one axis, meet in phase quadrature.",
    "first amplitude mm", "second amplitude mm", "resultant amplitude mm", 3, 2,
    (x,y) => Math.hypot(x,y), "Phase difference π/2 makes the phasors perpendicular. The magnitude is √(x² + y²)."],
  "n-wave-07": [
    "A string is fixed at both ends. Its wave speed is 120 m/s.",
    "harmonic number", "length m", "mode frequency Hz", 1, 0.2,
    (x,y) => 60*x/y, "Fit x half-wavelengths in length y, giving f = 120x/(2y)."],
  "n-wave-08": [
    "Nearby tones at 440 Hz and a slightly higher frequency produce beats.",
    "frequency difference Hz", "listening time s", "complete beat cycles", 1, 2,
    (x,y) => x*y, "Beat frequency equals the frequency difference. Multiply by the time to count cycles."],
  "field": [
    "A positive test charge is stationary in a uniform electric field.",
    "charge μC", "field strength N/C", "electric force mN", 2, 100,
    (x,y) => x*y/1000, "Force is qE. A microcoulomb times N/C gives μN, so divide by 1000."],
  "t20-01": [
    "Two identical isolated metal spheres with positive charges touch and are then separated far apart.",
    "first charge nC", "second charge nC", "final charge per sphere nC", 2, 3,
    (x,y) => (x+y)/2, "Total charge is conserved and identical spheres share it equally."],
  "t20-02": [
    "Two point charges in vacuum are 0.3 m apart. Take k = 9 × 10⁹ SI.",
    "first magnitude μC", "second magnitude μC", "force magnitude N", 1, 2,
    (x,y) => 0.1*x*y, "Use kq₁q₂/r². Substituting 0.3 m and converting both charges gives 0.1xy."],
  "t20-03": [
    "A positive point charge is isolated in vacuum. Use k = 9 × 10⁹ SI.",
    "source charge nC", "distance m", "field strength N/C", 10, 0.5,
    (x,y) => 9*x/y**2, "Radial flux spreads over area proportional to distance squared. E = kq/r²."],
  "t20-04": [
    "Two wide conducting plates are separated by an insulating air gap. The path crosses both metal plates and the gap normally. Ignore edge effects.",
    "field in gap V/m", "gap width cm", "potential difference magnitude V", 50, 2,
    (x,y) => x*y/100, "Inside the metal the field vanishes. Only the gap contributes, so multiply the gap field by its width in metres."],
  "t20-05": [
    "A thin ring carries uniform positive line charge.",
    "linear charge density nC/m", "radius cm", "total charge nC", 5, 10,
    (x,y) => 2*pi*x*y/100, "Integrate the constant density round circumference 2πr using r in metres."],
  "t20-07": [
    "A uniform field crosses a plane sheet at 60° to its normal.",
    "field N/C", "area m²", "electric flux N·m²/C", 20, 0.2,
    (x,y) => x*y/2, "Flux is EA cos 60° = xy/2."],
  "t20-08": [
    "A long uniformly charged line in vacuum can be treated as infinite. Take k = 9 × 10⁹ SI.",
    "line density nC/m", "radial distance m", "field strength N/C", 2, 0.1,
    (x,y) => 18*x/y, "A coaxial cylinder has flux E(2πrL). Gauss’s law gives E = 2kλ/r."],
  "n-field-03": [
    "Two positive charges lie 1 m west and 1 m south of a test point. Use k = 9 × 10⁹ SI.",
    "west charge nC", "south charge nC", "net field magnitude N/C", 2, 3,
    (x,y) => 9*Math.hypot(x,y), "The two fields are perpendicular with magnitudes 9x and 9y. Add them vectorially."],
  "n-field-06": [
    "A short ideal electric dipole is observed on its axis in vacuum. Use k = 9 × 10⁹ SI.",
    "dipole moment nC·m", "distance m", "axial field magnitude N/C", 1, 0.5,
    (x,y) => 18*x/y**3, "The two opposite source fields give the axial dipole expression 2kp/r³."],
  "n-field-07": [
    "A dipole moment makes 30° with a uniform electric field.",
    "moment μC·m", "field V/m", "torque magnitude μN·m", 1, 20,
    (x,y) => x*y/2, "The force couple has moment pE sin 30° = xy/2 in the given units."],
  "potential": [
    "A positive point charge in vacuum sets a potential relative to infinity. Use k = 9 × 10⁹ SI.",
    "charge nC", "distance m", "potential V", 5, 0.2,
    (x,y) => 9*x/y, "The point potential is kq/r. Nano cancels the factor 10⁹."],
  "t21-01": [
    "Two positive charges are assembled from infinity at 0.5 m separation in vacuum. Use k = 9 × 10⁹ SI.",
    "first charge μC", "second charge μC", "assembly work mJ", 1, 2,
    (x,y) => 18*x*y, "External work equals kq₁q₂/r. Convert both charges to C and work to mJ."],
  "t21-04": [
    "An observation point is at 60° to an ideal electric dipole axis in vacuum. Use k = 9 × 10⁹ SI.",
    "moment nC·m", "distance m", "potential V", 2, 1,
    (x,y) => 4.5*x/y**2, "The dipole potential kp cos θ/r² includes cos 60° = 1/2."],
  "n-potential-01": [
    "A positive charge moves to a point of higher potential.",
    "charge mC", "potential rise V", "potential energy increase mJ", 2, 3,
    (x,y) => x*y, "Potential difference is energy change per unit charge, so ΔU = qΔV."],
  "n-potential-03": [
    "Two positive sources are 1 m and 2 m from a point in vacuum. Take k = 9 × 10⁹ SI and zero at infinity.",
    "near charge nC", "far charge nC", "total potential V", 1, 2,
    (x,y) => 9*x+4.5*y, "Potential is scalar. Sum kq/r for each source to get 9x + 4.5y."],
  "t21-03": [
    "Parallel equipotential planes are in a uniform field.",
    "potential difference V", "normal separation cm", "field magnitude V/m", 10, 2,
    (x,y) => 100*x/y, "Only the normal separation matters. Divide potential difference by separation in metres."],
  "n-potential-06": [
    "A dipole turns slowly from parallel to antiparallel in a uniform electric field.",
    "dipole moment nC·m", "field N/C", "external work nJ", 1, 100,
    (x,y) => 2*x*y, "The energy −pE cos θ changes from −pE to +pE. The work is 2pE."],
  "cap": [
    "Two initially isolated capacitors are connected in parallel to a 6 V supply.",
    "first capacitance μF", "second capacitance μF", "sum of positive plate charges in μC", 2, 3,
    (x,y) => 6*(x+y), "Parallel capacitors share voltage. Sum their charges 6x and 6y."],
  "t23-01": [
    "An ideal capacitor stores charge on its plates.",
    "plate charge magnitude μC", "voltage V", "capacitance μF", 10, 1,
    (x,y) => x/y, "Use C = Q/V in microfarads."],
  "t23-02": [
    "Two ideal capacitors are connected in series.",
    "first capacitance μF", "second capacitance μF", "equivalent capacitance μF", 3, 2,
    (x,y) => x*y/(x+y), "Charge is common and voltages add. Invert 1/x + 1/y to obtain xy/(x+y)."],
  "t23-03": [
    "A dielectric completely fills a capacitor that remains connected to its battery.",
    "initial charge μC", "relative permittivity", "final charge μC", 4, 1,
    (x,y) => x*y, "At fixed voltage, charge scales with capacitance. Filling the gap increases both by factor y."],
  "t23-06": [
    "A dielectric of relative permittivity 3 completely fills the gap of an initially empty parallel-plate capacitor. Ignore fringing. Take ε₀ = 8.85 pF/m.",
    "plate area cm²", "gap mm", "capacitance after insertion in pF", 100, 0.5,
    (x,y) => 2.655*x/y, "Convert A/d to 0.1x/y m. The filled capacitance is 3ε₀A/d, giving 2.655x/y pF."],
  "t23-05": [
    "A discharged capacitor is charged through a resistor by an ideal DC source.",
    "resistance kΩ", "capacitance μF", "time to reach fraction 1 − 1/e of final charge in ms", 2, 5,
    (x,y) => x*y, "At one time constant the remaining deficit is 1/e. RC in kΩ and μF gives ms."],
  "n-cap-05": [
    "An isolated ideal capacitor is charged to a measured voltage.",
    "capacitance μF", "voltage V", "stored energy μJ", 2, 3,
    (x,y) => x*y*y/2, "Average potential during charging is half the final value. U = CV²/2."],
  "current": [
    "An ideal battery powers a series circuit with a fixed 4 Ω resistor and an adjustable resistor.",
    "battery voltage V", "adjustable resistance Ω", "circuit current A", 6, 2,
    (x,y) => x/(4+y), "Series resistance is 4 + y. Apply Ohm’s law to the entire loop."],
  "t22-01": [
    "Charge crosses a wire section at a constant rate.",
    "transferred charge C", "time s", "current A", 3, 2,
    (x,y) => x/y, "Current is transferred charge per time, x/y."],
  "t22-02": [
    "Two currents enter a junction. One branch takes away 1 A and the rest leaves by a fourth wire.",
    "first incoming current A", "second incoming current A", "fourth current A", 1, 0.5,
    (x,y) => x+y-1, "Kirchhoff’s junction rule equates incoming and outgoing currents. Subtract 1 A from the total entering."],
  "t22-04": [
    "A Wheatstone bridge balances with arms P and Q on the left and R and S on the right, listed top to bottom. R = 100 Ω.",
    "P in Ω", "Q in Ω", "S in Ω", 20, 10,
    (x,y) => 100*y/x, "Equal junction potentials imply P/Q = R/S. Thus S = 100Q/P."],
  "t22-07": [
    "Identical 2 V cells of internal resistance 0.5 Ω each are in series aiding a single load.",
    "cell count", "load Ω", "current A", 1, 1,
    (x,y) => 2*x/(y+0.5*x), "Add emfs and internal resistances. Apply the loop rule to get 2x/(y + 0.5x)."],
  "t22-06": [
    "A steady current heats a resistor for 20 s.",
    "current A", "resistance Ω", "heat released J", 0.5, 2,
    (x,y) => 20*x*x*y, "Joule heating is I²Rt. Substitute t = 20 s."],
  "t22-08": [
    "A nonideal voltmeter is connected directly across a regulated output.",
    "voltage V", "meter resistance kΩ", "meter current mA", 2, 10,
    (x,y) => x/y, "The voltage across the meter divided by its resistance gives the current in mA."],
  "n-current-02": [
    "Mobile carriers drift in a wire.",
    "mobile charge magnitude per unit length C/m", "drift speed mm/s", "current magnitude mA", 100, 0.1,
    (x,y) => x*y, "In time t the passing charge is linear charge density times vt. Thus I = xy in mA."],
  "n-current-03": [
    "An ohmic resistor is held at fixed temperature.",
    "current mA", "resistance kΩ", "potential drop V", 2, 1,
    (x,y) => x*y, "The prefixes milli and kilo cancel in V = IR."],
  "n-current-04": [
    "A device has a curved voltage–current characteristic through the origin. Two nearby points define a chord.",
    "voltage increase mV", "current increase mA", "chord slope in Ω on a V versus I plot", 30, 2,
    (x,y) => x/y, "The chord slope is ΔV/ΔI, distinct from the ratio at a single operating point."],
  "n-current-05": [
    "A fixed resistor has a steady voltage across it.",
    "voltage V", "resistance Ω", "power W", 6, 3,
    (x,y) => x*x/y, "Replace I by V/R in VI to obtain V²/R."],
  "n-current-06": [
    "A wire of area 1 mm² has uniform resistivity.",
    "resistivity μΩ·m", "length m", "resistance Ω", 0.2, 2,
    (x,y) => x*y, "R = ρL/A. Here the micro prefix cancels the 10⁻⁶ m² area."],
  "n-current-08": [
    "A metal has temperature coefficient 0.004 per kelvin. Assume a linear law.",
    "initial resistance Ω", "temperature increase K", "final resistance Ω", 10, 10,
    (x,y) => x*(1+0.004*y), "Add the change αR₀ΔT to the original resistance, giving x(1 + 0.004y)."],
  "n-current-09": [
    "A cell of emf 12 V supplies a load.",
    "current A", "internal resistance Ω", "terminal voltage V", 0.2, 0.2,
    (x,y) => 12-x*y, "Internal voltage loss is Ir. Subtract it from the emf."],
  "n-current-13": [
    "A uniform metre bridge balances with an unknown left gap and a known right gap.",
    "balance length from left cm", "known resistance Ω", "unknown resistance Ω", 10, 2,
    (x,y) => x*y/(100-x), "At balance the gap ratio equals the wire length ratio x/(100 − x). Multiply by y."],
  "magnet": [
    "A charged particle follows a circular path perpendicular to a uniform magnetic field.",
    "momentum magnitude divided by absolute charge in T·m", "field T", "orbit radius m", 0.2, 0.1,
    (x,y) => x/y, "Magnetic force supplies the centripetal acceleration. Radius equals momentum divided by charge magnitude and field."],
  "t24-02": [
    "A circular loop carries steady current in vacuum. Take μ₀ = 4π × 10⁻⁷ SI.",
    "current A", "radius cm", "central field μT", 2, 5,
    (x,y) => 20*pi*x/y, "Biot–Savart gives μ₀I/(2R). Convert centimetres and microtesla to obtain 20πx/y."],
  "t24-04": [
    "A long air solenoid has negligible end effects. Use μ₀ = 4π × 10⁻⁷ SI.",
    "turns per metre", "current A", "internal field mT", 200, 1,
    (x,y) => 4*pi*0.0001*x*y, "Ampere’s law gives B = μ₀nI. Multiply tesla by 1000."],
  "t24-05": [
    "A charged particle moves at 30° to a uniform magnetic field of 2 T.",
    "charge magnitude μC", "speed m/s", "magnetic force μN", 2, 100,
    (x,y) => x*y, "Use qvB sin θ. Here B sin θ is one in SI units."],
  "t24-06": [
    "A velocity selector uses perpendicular electric and magnetic fields. The two forces exactly cancel for a transverse beam.",
    "electric field V/m", "magnetic field mT", "selected speed km/s", 100, 2,
    (x,y) => x/y, "Balance qE with qvB. The magnetic milli prefix and speed conversion cancel."],
  "t24-07": [
    "A straight wire extends 0.4 m perpendicular to a uniform magnetic field.",
    "current A", "field T", "force magnitude N", 3, 0.1,
    (x,y) => 0.4*x*y, "The entire length contributes. Force is BIL = 0.4xy."],
  "t24-09": [
    "A single-turn current loop has its normal perpendicular to a 0.2 T field.",
    "current A", "area cm²", "torque mN·m", 1, 20,
    (x,y) => 0.02*x*y, "Maximum torque is IAB. The area conversion and mN conversion give 0.02xy."],
  "t25-01": [
    "A bar magnet is represented by a solenoid with 200 turns and the same dipole moment.",
    "equivalent current A", "coil area cm²", "magnetic moment A·m²", 0.5, 10,
    (x,y) => 0.02*x*y, "The moments of the turns add. Use NIA with area in square metres."],
  "t24-03": [
    "A long straight wire in air carries current. Use μ₀ = 4π × 10⁻⁷ SI.",
    "current A", "distance from wire cm", "field μT", 5, 2,
    (x,y) => 20*x/y, "The field is μ₀I/(2πr). Convert cm to m and T to μT."],
  "n-magnet-04": [
    "A positive charge moves perpendicular to a 1 T field. The magnetic and electric forces point the same way.",
    "speed m/s", "electric field V/m", "resultant force per charge N/C", 100, 50,
    (x,y) => x+y, "The forces reinforce. Divide q(E + vB) by q and use B = 1 T."],
  "n-magnet-06": [
    "Two long straight parallel wires in vacuum carry equal currents in the same direction. Take μ₀ = 4π × 10⁻⁷ SI.",
    "current per wire A", "separation cm", "attractive force per length μN/m", 2, 5,
    (x,y) => 20*x*x/y, "Each wire experiences the field of the other. Use μ₀I²/(2πd) per metre."],
  "n-magnet-08": [
    "A moving-coil galvanometer works in a radial field. The restoring spring is linear.",
    "deflection divisions", "current μA", "current sensitivity divisions per μA", 10, 2,
    (x,y) => x/y, "Current sensitivity is deflection divided by current."],
  "n-magnet-09": [
    "A galvanometer of resistance 50 Ω becomes a voltmeter by adding a series resistor.",
    "desired full scale voltage V", "full scale current mA", "series resistance Ω", 2, 1,
    (x,y) => 1000*x/y-50, "Total resistance is 1000x/y Ω. Remove the existing 50 Ω to obtain the extra resistance."],
  "n-magnet-10": [
    "A flat coil of 50 turns carries current.",
    "current A", "area per turn cm²", "magnetic moment A·m²", 0.5, 20,
    (x,y) => 0.005*x*y, "Add the individual loop moments. NIA = 50xy × 10⁻⁴."],
  "n-magnet-12": [
    "A short bar magnet is observed far away on its equatorial line. Use μ₀/(4π) = 10⁻⁷ SI.",
    "dipole moment A·m²", "distance m", "field magnitude μT", 2, 0.5,
    (x,y) => 0.1*x/y**3, "The equatorial dipole field has magnitude μ₀m/(4πr³), half the axial value."],
  "n-magnet-13": [
    "A bar magnet makes a 30° angle with a uniform field.",
    "dipole moment A·m²", "field mT", "torque magnitude mN·m", 2, 5,
    (x,y) => x*y/2, "The torque is mB sin θ. Use sin 30° = 1/2."],
  "n-magnet-15": [
    "A dilute paramagnet obeys Curie’s law over the whole range.",
    "Curie constant K", "temperature K", "dimensionless susceptibility", 0.01, 100,
    (x,y) => x/y, "Curie’s law predicts inverse absolute temperature dependence, χ = C/T."],
  "induction": [
    "A conducting rod slides perpendicular to its length and to a field of 0.5 T. The rod is normal to the field.",
    "length m", "speed m/s", "motional emf V", 0.2, 2,
    (x,y) => 0.5*x*y, "The magnetic force separates charges until E = vB. Across length x the emf is 0.5xy."],
  "t26-02": [
    "Outward flux through a single closed loop increases uniformly as seen by an observer. Ignore self-inductance.",
    "flux increase per second mWb/s", "resistance Ω", "clockwise current mA", 10, 2,
    (x,y) => x/y, "Lenz’s law requires an inward induced field, hence a clockwise current. Divide the induced millivolts by resistance."],
  "t26-03": [
    "Flux through every turn of a coil changes by 4 mWb in the same interval.",
    "turn count", "interval ms", "average emf magnitude V", 20, 5,
    (x,y) => 4*x/y, "Faraday’s law uses the change in flux linkage. Divide 4x mWb by y ms."],
  "t26-04": [
    "The area vector of a fixed single-turn loop is parallel to a uniform magnetic field whose magnitude changes linearly.",
    "area cm²", "field change rate T/s", "induced emf magnitude mV", 20, 1,
    (x,y) => 0.1*x*y, "Flux is BA. At fixed area the emf magnitude is A times the rate of field change."],
  "t26-05": [
    "Current through an ideal inductor rises uniformly from zero in 5 ms.",
    "inductance mH", "final current A", "back emf magnitude V", 10, 2,
    (x,y) => x*y/5, "Use LΔI/Δt. The milli factors cancel."],
  "t26-06": [
    "An open secondary coil is magnetically coupled to a primary.",
    "mutual inductance mH", "primary current slope A/s", "secondary emf magnitude mV", 5, 20,
    (x,y) => x*y, "Changing primary current induces secondary voltage of magnitude M times the slope."],
  "n-induction-04": [
    "Model an eddy current path as a closed resistive loop with negligible inductance.",
    "induced emf mV", "loop resistance mΩ", "heating power mW", 10, 5,
    (x,y) => x*x/y, "The loop dissipates emf squared divided by resistance. Milli units leave mW."],
  "ac": [
    "A sinusoidal source drives a series circuit with fixed resistance of 10 Ω.",
    "rms voltage V", "net reactance magnitude Ω", "rms current A", 20, 5,
    (x,y) => x/Math.hypot(10,y), "Resistance and net reactance are in quadrature. Divide rms voltage by √(100 + y²)."],
  "t27-05": [
    "A series LCR circuit is tuned to resonance.",
    "inductance mH", "capacitance μF", "resonant frequency Hz", 10, 2,
    (x,y) => 1/(2*pi*sqrt(x*y*1e-9)), "Set inductive and capacitive reactances equal. Use 1/(2π√LC) after converting to SI."],
  "t27-07": [
    "An ideal unloaded transformer has 100 primary turns.",
    "primary rms voltage V", "secondary turns", "secondary rms voltage V", 20, 50,
    (x,y) => x*y/100, "Voltage per turn is common to both coils. Multiply x/100 by y."],
  "t27-02": [
    "A resistor alone is connected to a sinusoidal supply.",
    "peak voltage V", "resistance Ω", "average power W", 20, 10,
    (x,y) => x*x/(2*y), "The square of rms voltage is half the peak voltage squared. Divide by resistance."],
  "n-ac-02": [
    "A resistor carries sinusoidal current.",
    "peak current A", "resistance Ω", "rms voltage V", 1, 5,
    (x,y) => x*y/sqrt(2), "Rms current is peak divided by √2. Multiply it by resistance."],
  "n-ac-03": [
    "A pure inductor is driven sinusoidally.",
    "frequency Hz", "inductance mH", "reactance Ω", 20, 10,
    (x,y) => 2*pi*x*y/1000, "Inductive reactance is 2πfL. Convert mH to H."],
  "n-ac-05": [
    "An AC load draws 2 A rms.",
    "rms voltage V", "power factor", "real power W", 40, 0.1,
    (x,y) => 2*x*y, "Only the in-phase component contributes to average power. P = VI cos φ."],
  "n-ac-06": [
    "A single-turn AC generator rotates a loop in a uniform 0.4 T field about an in-plane axis perpendicular to the field.",
    "loop area cm²", "angular speed rad/s", "peak emf mV", 50, 10,
    (x,y) => 0.04*x*y, "A sinusoidal flux gives peak emf BAω. Convert area to m² and voltage to mV."],
  "em": [
    "A radio signal travels in vacuum. Use c = 3 × 10⁸ m/s.",
    "carrier frequency MHz", "time μs", "distance travelled in wavelengths", 10, 2,
    (x,y) => x*y, "Distance divided by wavelength equals elapsed time times frequency. Mega and micro cancel."],
  "t28-01": [
    "A plane electromagnetic wave travels in vacuum. Take c = 3 × 10⁸ m/s.",
    "peak magnetic field nT", "fraction of peak field at a point", "electric field magnitude there V/m", 100, 0.1,
    (x,y) => 0.3*x*y, "The two transverse fields are in phase with E = cB. The instantaneous magnetic magnitude is xy nT."],
  "n-em-01": [
    "A charging capacitor has a uniform changing field and no fringing. Take ε₀ = 8.85 pF/m.",
    "area m²", "electric field slope V/(m s)", "displacement current pA", 0.1, 100,
    (x,y) => 8.85*x*y, "Displacement current is ε₀ times the rate of electric flux change, giving 8.85xy pA."],
  "n-em-03": [
    "A microwave transmitter operates in vacuum. Take c = 3 × 10⁸ m/s.",
    "frequency GHz", "number of wavelengths", "path length cm", 1, 2,
    (x,y) => 30*y/x, "Each wavelength is c/f = 30/x cm. Multiply by y."],
  "n-em-04": [
    "A gamma pulse consists of photons of equal energy.",
    "energy per photon MeV", "photon count in millions", "pulse energy in millions of MeV", 0.5, 10,
    (x,y) => x*y, "Photon energies add, so multiply energy per photon by the given count."],
  "n-em-06": [
    "A radar pulse makes a round trip through air. Use speed 300 m/μs.",
    "echo delay μs", "number of equal range intervals to target", "length of each range interval m", 20, 2,
    (x,y) => 150*x/y, "Radar range is half the round-trip distance. Divide 150x metres by y intervals."],
  "ray": [
    "A thin positive lens forms a sharp image of a distant object on a screen. A second thin positive lens is placed in contact. Both are in air.",
    "first power D", "second power D", "new image distance for an object at infinity cm", 1, 2,
    (x,y) => 100/(x+y), "Contact powers add. Parallel light converges at the focal length, 100/(x + y) cm."],
  "t29-01": [
    "A person faces a plane mirror, initially stationary, then walks away while the mirror stays fixed.",
    "initial distance m", "distance walked m", "final person to image separation m", 1, 0.5,
    (x,y) => 2*(x+y), "The virtual image lies as far behind the mirror as the person is in front. Double the final object distance."],
  "t29-02": [
    "A real object is placed beyond the focus of a concave mirror. Use positive distance magnitudes.",
    "object distance cm", "focal length cm", "real image distance cm", 30, 5,
    (x,y) => x*y/(x-y), "Use 1/f = 1/u + 1/v for a real image, then solve for v = uf/(u − f)."],
  "t29-03": [
    "In an ideal refraction model, light enters a transparent medium from air of index 1.",
    "sine of incidence", "index of the medium", "sine of refraction", 0.1, 0.6,
    (x,y) => x/y, "Snell’s law equates the incident sine to the index of the medium times the refracted sine."],
  "t29-04": [
    "A prism in air is used at minimum deviation.",
    "apex angle degrees", "minimum deviation degrees", "angle of incidence degrees", 8, 3,
    (x,y) => (x+y)/2, "Symmetry gives equal incidence and emergence. Use δ = 2i − A."],
  "t29-05": [
    "At an ideal interface light travels from higher to lower refractive index.",
    "higher refractive index", "lower refractive index", "sine of critical angle", 2.5, 0.5,
    (x,y) => y/x, "At critical incidence the refraction angle is 90°. Divide the lower index by the higher."],
  "t29-06": [
    "Parallel paraxial rays enter a convex spherical surface from air of index 1.",
    "radius cm", "second refractive index", "image distance cm", 5, 0.6,
    (x,y) => x*y/(y-1), "For a distant object the surface equation reduces to n/v = (n − 1)/R."],
  "t29-07": [
    "An ideal symmetric biconvex lens is in air.",
    "radius magnitude cm", "lens material index", "focal length cm", 10, 0.6,
    (x,y) => x/(2*(y-1)), "The opposite radii give 1/f = 2(n − 1)/R by the lens maker formula."],
  "n-ray-01": [
    "A plane mirror turns while the incident ray remains fixed in the plane of rotation. The reflected spot moves on a circular scale centred on the incidence point.",
    "mirror rotation rad", "scale radius m", "arc swept m", 0.02, 1,
    (x,y) => 2*x*y, "Reflection doubles the angular turn. Arc length is radius times the reflected turn."],
  "n-ray-07": [
    "A real object forms a real image through a thin lens.",
    "object height mm", "absolute transverse magnification", "image height magnitude mm", 2, 0.5,
    (x,y) => x*y, "Absolute magnification is image height divided by object height. Rearrange for image height."],
  "n-ray-08": [
    "A stronger positive and a weaker negative thin lens touch in air.",
    "positive power D", "magnitude of negative power D", "net power D", 5, 1,
    (x,y) => x-y, "Use signed powers. The negative lens subtracts y from x."],
  "n-ray-10": [
    "A compound microscope gives a final image at infinity. Use near point 25 cm.",
    "objective magnification magnitude", "eyepiece focal length cm", "angular magnification magnitude", 5, 1,
    (x,y) => 25*x/y, "Eyepiece magnification is D/f. Multiply by the objective magnification."],
  "n-ray-11": [
    "An astronomical telescope is in normal adjustment.",
    "objective focal length cm", "eyepiece focal length cm", "magnifying power magnitude", 40, 2,
    (x,y) => x/y, "For a relaxed eye the angular magnification magnitude is the ratio of focal lengths."],
  "optwave": [
    "Two coherent, initially in-phase monochromatic waves travel unequal paths through air. Use the wavelength in air.",
    "path difference μm", "wavelength nm", "unwrapped phase difference in cycles", 1, 100,
    (x,y) => 1000*x/y, "A wavelength corresponds to one cycle. Express both lengths in nm and divide."],
  "t30-01": [
    "A plane wavefront propagates normally in a homogeneous medium.",
    "wave speed m/s", "time ms", "secondary wavelet radius mm", 50, 1,
    (x,y) => x*y, "A Huygens wavelet expands a distance vt. In m/s and ms this gives mm."],
  "t30-02": [
    "Two coherent beams with parallel polarisation interfere constructively. Field amplitudes are in units whose squares give intensity in W/m².",
    "first amplitude", "second amplitude", "peak intensity W/m²", 2, 1,
    (x,y) => (x+y)**2, "Add amplitudes before squaring for a bright fringe. The intensity is (x + y)²."],
  "t30-09": [
    "A beam enters a transparent material from air at Brewster incidence.",
    "material index", "reflected beam path length m", "horizontal displacement along interface m", 0.6, 2,
    (x,y) => y*x/sqrt(1+x*x), "At Brewster incidence tan θ = x. The reflected angle is θ from the normal, so the projection is y sin θ."],
  "n-optwave-02": [
    "A wavefront crosses a boundary into a slower medium. The incident angle has sine 0.6.",
    "incident speed m/s", "transmitted speed m/s", "sine of transmitted angle", 500, 100,
    (x,y) => 0.6*y/x, "Huygens construction gives sin i / sin r = v₁/v₂. Thus sin r = 0.6y/x."],
  "n-optwave-04": [
    "A Young double slit uses 600 nm light in air. Use the small-angle approximation.",
    "screen distance m", "slit separation mm", "fringe width mm", 1, 0.2,
    (x,y) => 0.6*x/y, "Adjacent fringes differ by one wavelength in path. Width λD/d becomes 0.6x/y mm."],
  "n-optwave-05": [
    "A narrow slit diffracts 500 nm light onto a distant screen. Use small angles.",
    "screen distance m", "slit width mm", "central maximum width mm", 1, 0.05,
    (x,y) => x/y, "The first minima are on opposite sides. Full width is 2λD/a = x/y mm."],
  "n-optwave-07": [
    "Plane-polarised light strikes an ideal analyser.",
    "incident intensity W/m²", "cosine of angle between polarisation and analyser axis", "transmitted intensity W/m²", 20, 0.1,
    (x,y) => x*y*y, "The transmitted field component scales by cos θ. Intensity therefore scales by cos² θ."],
  "dual": [
    "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s.",
    "number of identical photons moving in the same direction", "wavelength nm", "total momentum in 10⁻²⁷ kg·m/s", 100, 100,
    (x,y) => 663*x/y, "Momenta add along one direction. Convert wavelength to metres and evaluate xh/λ in the stated units."],
  "t31-01": [
    "A pulse contains monochromatic light. Use hc = 1240 eV·nm.",
    "photon count", "wavelength nm", "total energy eV", 10, 100,
    (x,y) => 1240*x/y, "Wave wavelength determines particle energy hc/λ. Multiply by photon count."],
  "t31-02": [
    "A photocathode converts a fraction of incident photons to emitted electrons. Collect all electrons. Take e = 1.6 × 10⁻¹⁹ C.",
    "photon rate in 10¹² per second", "conversion fraction", "saturation current nA", 2, 0.1,
    (x,y) => 160*x*y, "Multiply photon rate by conversion fraction and elementary charge. Convert amperes to nA."],
  "n-dual-03": [
    "In a Lenard-style experiment above threshold, light intensity controls the saturation current at fixed frequency. A collector runs at saturation.",
    "current μA", "illumination time ms", "charge collected nC", 2, 3,
    (x,y) => x*y, "At saturation all photoelectrons are collected. Charge equals steady current times time, giving xy nC."],
  "n-dual-04": [
    "Photons eject electrons from a clean metal surface.",
    "photon energy eV", "work function eV", "stopping potential V", 5, 1,
    (x,y) => x-y, "Einstein’s equation gives Kmax = photon energy minus work function. Its value in eV equals the stopping voltage in V."],
  "n-dual-05": [
    "A nonrelativistic particle travels freely. Take h = 6.63 × 10⁻³⁴ J·s.",
    "mass in 10⁻²⁷ kg", "speed in km/s", "de Broglie wavelength nm", 1, 2,
    (x,y) => 0.663/(x*y), "Insert momentum mv into λ = h/p. In the stated units λ = 0.663/(xy) nm."],
  "atom": [
    "A hydrogen electron is in a stationary Bohr orbit. Use ground binding energy 13.6 eV.",
    "principal quantum number", "number of independent atoms in this state", "total energy to ionise all atoms eV", 1, 10,
    (x,y) => 13.6*y/x**2, "Each electron needs 13.6/n² eV to reach zero energy. Sum over all atoms."],
  "t32-02": [
    "A hydrogen spectral line ends at level 1. Neglect recoil. Take the Rydberg energy as 13.6 eV.",
    "upper level number", "photon count", "total emitted energy eV", 1, 10,
    (x,y) => 13.6*(1-1/x**2)*y, "Subtract the two Bohr energies. Each photon carries 13.6(1 − 1/n²) eV."],
  "t32-04": [
    "An X-ray beam contains identical photons. Use hc = 1.24 keV·nm.",
    "photon count", "wavelength nm", "total energy keV", 100, 0.02,
    (x,y) => 1.24*x/y, "For each X-ray photon E = hc/λ. Sum over the beam."],
  "n-atom-01": [
    "An alpha particle approaches a heavy bare nucleus head-on. Ignore recoil. Use ke² = 1.44 MeV·fm and classical electrostatic repulsion.",
    "atomic number", "initial kinetic energy MeV", "closest distance fm", 10, 0.2,
    (x,y) => 2.88*x/y, "At the turning point all initial energy becomes 2Zke²/r. Solve for r."],
  "n-atom-02": [
    "In the Bohr model a hydrogen-like ion has one electron. Use a₀ = 0.0529 nm.",
    "principal quantum number", "nuclear charge number", "orbital radius nm", 1, 1,
    (x,y) => 0.0529*x*x/y, "Quantised angular momentum and Coulomb attraction give r = a₀n²/Z."],
  "n-atom-03": [
    "A hydrogen electron drops to level 2, emitting one photon. Use 13.6 eV as the ground binding energy. Consider identical events.",
    "upper level number", "number of events", "combined photon energy eV", 2, 2,
    (x,y) => 13.6*(0.25-1/x**2)*y, "For a Balmer transition each photon carries 13.6(1/4 − 1/n²) eV."],
  "nucleus": [
    "A collection consists of identical nuclei.",
    "mass number", "binding energy per nucleon MeV", "total binding energy of one nucleus MeV", 20, 1,
    (x,y) => x*y, "Multiply binding energy per nucleon by the number of nucleons."],
  "t33-01": [
    "Use the constant-density nuclear model. Compare two nuclei.",
    "first mass number", "second mass number", "first to second radius ratio", 20, 10,
    (x,y) => Math.cbrt(x/y), "Divide the two radii. The scale constant cancels, leaving the cube root of the mass number ratio."],
  "t33-02": [
    "A large sample has a single radioactive species and no replenishment.",
    "initial count in millions", "elapsed half-lives", "expected count in millions", 100, 1,
    (x,y) => x/2**y, "Each half-life multiplies the surviving count by one half. After y half-lives use x/2ʸ."],
  "n-nucleus-02": [
    "A reaction releases energy from a measured mass decrease. Use 1 u = 931.5 MeV/c².",
    "mass decrease per event u", "number of events", "combined energy MeV", 0.01, 10,
    (x,y) => 931.5*x*y, "The total mass decrease is xy u. Multiply by 931.5 MeV per u using E = Δmc²."],
  "n-nucleus-03": [
    "A model mass table lists the binding energy and nucleon count of a nucleus. Use 1 u = 931.5 MeV/c².",
    "total binding energy MeV", "nucleon number", "mass defect per nucleon in thousandths of u", 40, 20,
    (x,y) => 1000*x/(931.5*y), "Divide binding energy by 931.5 to get mass defect in u. Divide by nucleon count and multiply by 1000."],
  "n-nucleus-04": [
    "A set of independent fusion events releases 17.6 MeV each. A detector records part of that energy.",
    "event count", "recorded fraction", "energy recorded MeV", 100, 0.1,
    (x,y) => 17.6*x*y, "Total released energy is 17.6x MeV. Multiply by y to find the recorded share."],
  "devices": [
    "A forward-biased silicon diode with constant 0.7 V drop is in series with a resistor and a DC source.",
    "supply V", "resistance kΩ", "current mA", 2, 1,
    (x,y) => (x-0.7)/y, "Subtract the diode drop from the supply before applying Ohm’s law to the resistor."],
  "t34-02": [
    "An ideal half-wave rectifier feeds a pure resistance from a sinusoidal source without smoothing.",
    "peak voltage V", "resistance kΩ", "mean load current mA", 5, 2,
    (x,y) => x/(pi*y), "Average the positive half-cycle over the full period. The mean voltage is peak divided by π, so current is x/(πy)."],
  "n-devices-01": [
    "In a semiconductor assume electron conduction dominates. Take elementary charge 1.6 × 10⁻¹⁹ C.",
    "electron density in 10²⁰ per m³", "electron mobility m²/(V s)", "conductivity S/m", 2, 0.05,
    (x,y) => 16*x*y, "The electron contribution is neμ. Combining powers of ten gives 16xy."],
  "n-devices-03": [
    "A solar cell is operating at its maximum power point.",
    "terminal voltage mV", "output current mA", "electrical power mW", 90, 10,
    (x,y) => x*y/1000, "Multiply terminal voltage and current. The product in μW is divided by 1000 for mW."],
  "n-devices-04": [
    "An ideal 5 V Zener regulates a supply through a series resistor. No external load is attached.",
    "supply V", "series resistance kΩ", "Zener current mA", 4, 1,
    (x,y) => (x-5)/y, "In breakdown the resistor drops x − 5 volts. Its current flows entirely through the Zener."],
  "lengthlab": [
    "A digital calliper reads high by a fixed positive offset.",
    "display mm", "zero error mm", "corrected length mm", 5, 0.02,
    (x,y) => x-y, "An overreading is removed by subtracting the positive zero error."],
  "t19-01": [
    "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. The main scale is in millimetres. The vernier has ten divisions and zero error is absent.",
    "main reading mm", "coinciding vernier division", "internal diameter mm", 10, 1,
    (x,y) => x+0.1*y, "Add the main reading and the coincidence number times least count."],
  "t19-02": [
    "A screw gauge measures wire diameter with least count 0.01 mm and positive zero error 0.03 mm.",
    "sleeve reading mm", "circular scale divisions", "corrected diameter mm", 0.5, 5,
    (x,y) => x+0.01*y-0.03, "The observed reading is x + 0.01y. Subtract 0.03 mm for the positive error."],
  "mechlab": [
    "A simple pendulum is timed over many small swings. Use π² = 9.87.",
    "length m", "measured period s", "inferred gravity m/s²", 0.2, 0.5,
    (x,y) => 39.48*x/y**2, "Rearrange T = 2π√(L/g) to g = 4π²L/T²."],
  "n-mechlab-01": [
    "A lightly damped small-angle pendulum produces a graph of amplitude squared against time. Use energy proportional to amplitude squared.",
    "initial amplitude squared cm²", "remaining amplitude squared cm²", "energy lost percent", 5, 1,
    (x,y) => 100*(1-y/x), "The remaining energy fraction is y/x. Subtract from one and multiply by 100."],
  "n-mechlab-02": [
    "A metre rule is supported at its own centre of mass. A 100 g mass balances an unknown mass on the opposite side.",
    "known mass arm cm", "unknown mass arm cm", "unknown mass g", 5, 4,
    (x,y) => 100*x/y, "Rule weight acts at the pivot. Balance moments to get my = 100x."],
  "n-mechlab-03": [
    "A wire of length 2 m and area 1 mm² is measured within its elastic range.",
    "added force N", "additional extension mm", "Young’s modulus GPa", 20, 0.1,
    (x,y) => 2*x/y, "Use FL/(AΔL). With the given dimensions and units the modulus is 2x/y GPa."],
  "n-mechlab-04": [
    "A clean capillary wets completely in a water sample containing detergent. Treat these as idealised measurements. Use density 1000 kg/m³ and g = 10 m/s².",
    "tube radius mm", "rise mm", "inferred surface tension mN/m", 0.05, 5,
    (x,y) => 5*x*y, "Balance weight against circumference times surface tension. γ = ρgrh/2 in SI."],
  "n-mechlab-05": [
    "A small sphere falls at terminal speed in Stokes flow. Density excess is 900 kg/m³. Use g = 10 m/s².",
    "radius mm", "terminal speed mm/s", "viscosity Pa·s", 0.1, 1,
    (x,y) => 2*x*x/y, "Rearrange Stokes balance to η = 2Δρgr²/(9v). Insert radius and speed in SI."],
  "thermallab": [
    "A heater warms a well-insulated sample of heat capacity 100 J/K. Ignore losses.",
    "heater power W", "heating time s", "temperature rise K", 10, 20,
    (x,y) => x*y/100, "The supplied energy is xy. Divide by the heat capacity."],
  "n-thermallab-01": [
    "In a room-temperature air column, a fork of frequency (500 + x) Hz gives consecutive resonances separated by (335 + y) mm. Assume constant end correction.",
    "frequency offset in Hz", "spacing offset in mm", "measured speed of sound in m/s", 1, 1,
    (x,y) => 0.002*(500+x)*(335+y), "Consecutive resonances differ by half a wavelength. Use v = 2fΔL = 2(500 + x)(335 + y)/1000 m/s."],
  "n-thermallab-02": [
    "A hot 100 g sample cools by 40 K while warming water in an ideal calorimeter. Water has specific heat 4.2 J/(g K).",
    "water mass g", "water temperature rise K", "sample specific heat J/(g K)", 20, 1,
    (x,y) => 4.2*x*y/4000, "Set 100c × 40 equal to water heat gain 4.2xy."],
  "electriclab": [
    "A voltmeter and ammeter measure a fixed element under load. Ignore meter errors.",
    "voltage V", "current mA", "power mW", 2, 10,
    (x,y) => x*y, "Multiply simultaneous voltage and current readings. V times mA gives mW."],
  "n-electriclab-01": [
    "A metre bridge balances at its midpoint. The test wire is 2 m long and the other gap holds a known resistance.",
    "known resistance Ω", "wire area mm²", "wire resistivity μΩ·m", 1, 0.1,
    (x,y) => x*y/2, "At midpoint the gap resistances are equal. Use ρ = RA/L with the measured wire area."],
  "n-electriclab-02": [
    "A wire gives a straight V versus I graph with an unknown constant voltage offset.",
    "voltage difference V", "current difference mA", "resistance Ω", 1, 20,
    (x,y) => 1000*x/y, "Subtracting readings removes the offset. The slope ΔV/ΔI gives resistance."],
  "n-electriclab-03": [
    "In a half-deflection experiment a galvanometer has a series resistance and a shunt that halves its deflection. Ignore cell resistance.",
    "series resistance Ω", "shunt Ω", "galvanometer resistance Ω", 1000, 10,
    (x,y) => x*y/(x-y), "The shunt relation is S = RG/(R + G). Solve to get G = RS/(R − S)."],
  "lightlab": [
    "A real object and its real image are located by removing parallax on an optical bench with a thin convex lens.",
    "object distance cm", "image distance cm", "focal length cm", 10, 5,
    (x,y) => x*y/(x+y), "For real conjugates the reciprocal focal length is 1/x + 1/y."],
  "n-lightlab-01": [
    "In front of a concave mirror, a pin shows no parallax with its coincident real image. The mirror lies at the larger scale coordinate.",
    "mirror mark cm", "pin mark cm", "focal length magnitude cm", 10, 2,
    (x,y) => (x-y)/2, "The pin to mirror distance is the radius of curvature. Divide it by two."],
  "n-lightlab-02": [
    "A prism in air is adjusted for minimum deviation. A ray traverses it symmetrically.",
    "incidence angle degrees", "prism angle degrees", "minimum deviation degrees", 10, 5,
    (x,y) => 2*x-y, "The incidence and emergence angles are equal. Subtract the prism angle from their sum, giving 2x − y."],
  "n-lightlab-03": [
    "A travelling microscope in air (index 1) views a transparent slab near normal incidence.",
    "apparent thickness mm", "upward shift of lower face mm", "refractive index", 2, 1,
    (x,y) => (x+y)/x, "The actual thickness is apparent thickness plus shift. Divide that sum by apparent thickness."],
  "diodelab": [
    "A diode test circuit uses a 6 V battery and a series resistor.",
    "diode voltage V", "series resistance kΩ", "measured current mA", 0.1, 1,
    (x,y) => (6-x)/y, "Voltage across the resistor is 6 − x. The current through it and the diode is the same."],
  "n-diodelab-01": [
    "A forward-biased junction is measured at two close points on its characteristic.",
    "change in voltage mV", "change in current mA", "two-point estimate of incremental resistance in Ω", 5, 1,
    (x,y) => x/y, "Approximate the local dV/dI by the ratio of the two measured increments."],
  "n-diodelab-02": [
    "A reverse-biased Zener is in breakdown with a 1 kΩ series resistor.",
    "source voltage V", "reverse current mA", "measured breakdown voltage V", 5, 1,
    (x,y) => x-y, "The resistor drop in volts equals the current in mA for 1 kΩ. Subtract this from the supply."],
};
