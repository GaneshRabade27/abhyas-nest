// Only store fields that changed. The option indices and question IDs are stable.
// For past attempts, show what the learner actually saw and identify superseded content.
export function asAttempted(current, session) {
  if (!current || session.practiceEdition >= 3 || !Object.hasOwn(previousEditions,current.id)) return current;
  return {...current, ...previousEditions[current.id], aiReviewStatus:'superseded'};
}
export const previousEditions = {
  "p04-t09-01-01": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. For x = 24, y = 12, find z."
  },
  "p04-t09-01-02": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. At y = 6, z ≈ 78. Which x fits?"
  },
  "p04-t09-01-03": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. Keep x = 12 and change y from 4 to 8. Find the ratio of final z to initial z."
  },
  "p04-t09-01-04": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. Start at x = 12, y = 6. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-t09-01-05": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. A trial changes from (20, 4) to (8, 12) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-t09-01-06": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. At x = 24, the displayed value of z is 41.6. The instrument consistently reads 20% below the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-t09-01-07": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-t09-01-08": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. Trial A has y = 8 and z ≈ 104. Trial B has x = 20 and z ≈ 44. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-t09-01-09": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. Nominal inputs are x = 16, y = 10. Independently x may deviate by up to 4 and y by up to 2. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-t09-01-10": {
    "prompt": "Along a straight track a force pointing forward increases linearly from 2 N to a larger value. Use x = final force N, y = distance m and z = work J. A sensor displays D = k·z + 6 with an unknown constant k. A calibration run at x = 16, y = 8 displays 186. The next display is 396. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-t13-02-01": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. For x = 80, y = 60, find z.",
    "options": [
      "54.2857",
      "81.4286",
      "13.5714",
      "162.857"
    ],
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). x = 80, y = 60 gives z ≈ 54.2857."
  },
  "p04-t13-02-02": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. At y = 30, z ≈ 60. Which x fits?",
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). Test the proposed first inputs. x = 40, y = 30 gives z ≈ 54.2857. x = 60, y = 30 gives z ≈ 60. x = 80, y = 30 gives z ≈ 63.6364. x = 120, y = 30 gives z ≈ 68."
  },
  "p04-t13-02-03": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. Keep x = 60 and change y from 20 to 40. Find the ratio of final z to initial z.",
    "options": [
      "0.861538",
      "1.16071",
      "1",
      "2"
    ],
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). x = 60, y = 20 gives z ≈ 65. x = 60, y = 40 gives z ≈ 56. Divide the second result by the first to get 0.861538."
  },
  "p04-t13-02-04": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. Start at x = 60, y = 30. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?",
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). x = 60, y = 30 gives z ≈ 60. x = 120, y = 30 gives z ≈ 68. x = 60, y = 60 gives z ≈ 50. Compare each new output with 60."
  },
  "p04-t13-02-05": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. A trial changes from (100, 20) to (40, 60) in (x, y). What is the signed percentage change in z? Give a positive value for an increase.",
    "options": [
      "-37.1429",
      "62.8571",
      "-59.0909",
      "37.1429"
    ],
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). x = 100, y = 20 gives z ≈ 70. x = 40, y = 60 gives z ≈ 44. Use 100(final − initial)/initial = -37.1429%."
  },
  "p04-t13-02-06": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. At x = 120, the displayed value of z is 54.4. The instrument consistently reads 20% below the true value. Which y fits the corrected result? Allow for rounding.",
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). Divide the reading by 0.8 to get z ≈ 68. Substitute each proposed y. x = 120, y = 20 gives z ≈ 71.4286. x = 120, y = 30 gives z ≈ 68. x = 120, y = 50 gives z ≈ 62.3529. x = 120, y = 70 gives z ≈ 57.8947."
  },
  "p04-t13-02-07": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding.",
    "options": [
      "(120, 30) → 68",
      "(140, 60) → 62",
      "(40, 40) → 50",
      "(80, 70) → 62.4"
    ],
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). x = 40, y = 40 gives z ≈ 50. x = 80, y = 70 gives z ≈ 52. x = 120, y = 30 gives z ≈ 68. x = 140, y = 60 gives z ≈ 62. The reported value for (80, 70) is 20% too high."
  },
  "p04-t13-02-08": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. Trial A has y = 40 and z ≈ 56. Trial B has x = 100 and z ≈ 70. A third trial takes x from A and y from B. Predict its z to the precision of the choices.",
    "options": [
      "56",
      "65",
      "70",
      "62.8571"
    ],
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). Recover x from A and y from B. x = 60, y = 40 gives z ≈ 56. x = 100, y = 20 gives z ≈ 70. Recombine the recovered inputs. x = 60, y = 20 gives z ≈ 65."
  },
  "p04-t13-02-09": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. Nominal inputs are x = 80, y = 50. Independently x may deviate by up to 20 and y by up to 10. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation.",
    "options": [
      "11.2934",
      "22.5869",
      "25.7143",
      "20.4545"
    ],
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). The model is monotone in each input here. Check the four corners. x = 60, y = 40 gives z ≈ 56. x = 60, y = 60 gives z ≈ 50. x = 100, y = 40 gives z ≈ 62.8571. x = 100, y = 60 gives z ≈ 57.5. Nominal z ≈ 56.9231. Compute 100(max − min)/nominal = 22.5869%."
  },
  "p04-t13-02-10": {
    "prompt": "An insulated cup mixes x grams of water at 80 °C with y grams at 20 °C. Ignore the cup. Use x = hot mass g, y = cold mass g and z = final temperature °C. A sensor displays D = k·z + 3 with an unknown constant k. A calibration run at x = 80, y = 40 displays 183. The next display is 161.182. Which (x, y) pair produced it? Allow for rounding.",
    "solution": "Equal heat lost and gained gives the mass-weighted mean (80x + 20y)/(x + y). x = 80, y = 40 gives z ≈ 60. Subtract 3 before dividing by this output to obtain k ≈ 3. The second display implies z ≈ 52.7273. x = 100, y = 30 gives z ≈ 66.1538. x = 40, y = 70 gives z ≈ 41.8182. x = 40, y = 30 gives z ≈ 54.2857. x = 60, y = 50 gives z ≈ 52.7273."
  },
  "p04-t17-03-01": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. For x = 5, y = 10, find z."
  },
  "p04-t17-03-02": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. At y = 6, z ≈ 8. Which x fits?"
  },
  "p04-t17-03-03": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. Keep x = 3 and change y from 4 to 8. Find the ratio of final z to initial z."
  },
  "p04-t17-03-04": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. Start at x = 3, y = 6. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-t17-03-05": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. A trial changes from (5, 4) to (2, 12) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-t17-03-06": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. At x = 6, the displayed value of z is 14.4. The instrument consistently reads 20% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-t17-03-07": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-t17-03-08": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. Trial A has y = 8 and z ≈ 14. Trial B has x = 5 and z ≈ 19. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-t17-03-09": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. Nominal inputs are x = 4, y = 10. Independently x may deviate by up to 1 and y by up to 2. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-t17-03-10": {
    "prompt": "Two coherent waves of equal frequency meet in phase. Use x = first amplitude cm, y = second amplitude cm and z = resultant amplitude cm. A sensor displays D = k·z + 6 with an unknown constant k. A calibration run at x = 4, y = 8 displays 42. The next display is 30. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-cap-01": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. For x = 6, y = 15, find z."
  },
  "p04-cap-02": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. At y = 9, z ≈ 78. Which x fits?"
  },
  "p04-cap-03": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. Keep x = 6 and change y from 6 to 12. Find the ratio of final z to initial z."
  },
  "p04-cap-04": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. Start at x = 6, y = 9. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-cap-05": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. A trial changes from (10, 6) to (4, 18) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-cap-06": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. At x = 12, the displayed value of z is 145.8. The instrument consistently reads 10% below the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-cap-07": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-cap-08": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. Trial A has y = 12 and z ≈ 144. Trial B has x = 10 and z ≈ 96. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-cap-09": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. Nominal inputs are x = 8, y = 15. Independently x may deviate by up to 2 and y by up to 3. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-cap-10": {
    "prompt": "Two initially isolated capacitors are connected in parallel to a 6 V supply. Use x = first capacitance μF, y = second capacitance μF and z = total stored charge μC. A sensor displays D = k·z + 2 with an unknown constant k. A calibration run at x = 8, y = 12 displays 302. The next display is 437. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-t23-06-01": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. For x = 400, y = 1, find z.",
    "options": [
      "265.5",
      "177",
      "88.5",
      "354"
    ],
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. x = 400, y = 1 gives z ≈ 354."
  },
  "p04-t23-06-02": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. At y = 1.5, z ≈ 236. Which x fits?",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. Test the proposed first inputs. x = 200, y = 1.5 gives z ≈ 118. x = 300, y = 1.5 gives z ≈ 177. x = 400, y = 1.5 gives z ≈ 236. x = 600, y = 1.5 gives z ≈ 354."
  },
  "p04-t23-06-03": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. Keep x = 300 and change y from 1 to 2. Find the ratio of final z to initial z.",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. x = 300, y = 1 gives z ≈ 265.5. x = 300, y = 2 gives z ≈ 132.75. Divide the second result by the first to get 0.5."
  },
  "p04-t23-06-04": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. Start at x = 300, y = 1.5. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. x = 300, y = 1.5 gives z ≈ 177. x = 600, y = 1.5 gives z ≈ 354. x = 300, y = 3 gives z ≈ 88.5. Compare each new output with 177."
  },
  "p04-t23-06-05": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. A trial changes from (500, 1) to (200, 3) in (x, y). What is the signed percentage change in z? Give a positive value for an increase.",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. x = 500, y = 1 gives z ≈ 442.5. x = 200, y = 3 gives z ≈ 59. Use 100(final − initial)/initial = -86.6667%."
  },
  "p04-t23-06-06": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. At x = 600, the displayed value of z is 166.886. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding.",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. Divide the reading by 1.1 to get z ≈ 151.714. Substitute each proposed y. x = 600, y = 1 gives z ≈ 531. x = 600, y = 1.5 gives z ≈ 354. x = 600, y = 2.5 gives z ≈ 212.4. x = 600, y = 3.5 gives z ≈ 151.714."
  },
  "p04-t23-06-07": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding.",
    "options": [
      "(400, 3.5) → 101.143",
      "(700, 3) → 247.8",
      "(600, 1.5) → 354",
      "(200, 2) → 88.5"
    ],
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. x = 200, y = 2 gives z ≈ 88.5. x = 400, y = 3.5 gives z ≈ 101.143. x = 600, y = 1.5 gives z ≈ 354. x = 700, y = 3 gives z ≈ 206.5. The reported value for (700, 3) is 20% too high."
  },
  "p04-t23-06-08": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. Trial A has y = 2 and z ≈ 265.5. Trial B has x = 500 and z ≈ 442.5. A third trial takes x from A and y from B. Predict its z to the precision of the choices.",
    "options": [
      "531",
      "221.25",
      "265.5",
      "442.5"
    ],
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. Recover x from A and y from B. x = 600, y = 2 gives z ≈ 265.5. x = 500, y = 1 gives z ≈ 442.5. Recombine the recovered inputs. x = 600, y = 1 gives z ≈ 531."
  },
  "p04-t23-06-09": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. Nominal inputs are x = 400, y = 2.5. Independently x may deviate by up to 100 and y by up to 0.5. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation.",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. The model is monotone in each input here. Check the four corners. x = 300, y = 2 gives z ≈ 132.75. x = 300, y = 3 gives z ≈ 88.5. x = 500, y = 2 gives z ≈ 221.25. x = 500, y = 3 gives z ≈ 147.5. Nominal z ≈ 141.6. Compute 100(max − min)/nominal = 93.75%."
  },
  "p04-t23-06-10": {
    "prompt": "A vacuum parallel plate capacitor has negligible fringing. Take ε₀ = 8.85 pF/m. Use x = plate area cm², y = gap mm and z = capacitance pF. A sensor displays D = k·z + 9 with an unknown constant k. A calibration run at x = 400, y = 2 displays 363. The next display is 211.286. Which (x, y) pair produced it? Allow for rounding.",
    "solution": "Use ε₀A/d. The ratio in metres is 0.1x/y. x = 400, y = 2 gives z ≈ 177. Subtract 9 before dividing by this output to obtain k ≈ 2. The second display implies z ≈ 101.143. x = 500, y = 1.5 gives z ≈ 295. x = 300, y = 2.5 gives z ≈ 106.2. x = 400, y = 1 gives z ≈ 354. x = 400, y = 3.5 gives z ≈ 101.143."
  },
  "p04-magnet-01": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. For x = 0.8, y = 0.2, find z."
  },
  "p04-magnet-02": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. At y = 0.3, z ≈ 1.33333. Which x fits?"
  },
  "p04-magnet-03": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. Keep x = 0.6 and change y from 0.2 to 0.4. Find the ratio of final z to initial z."
  },
  "p04-magnet-04": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. Start at x = 0.6, y = 0.3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-magnet-05": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. A trial changes from (1, 0.2) to (0.4, 0.6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-magnet-06": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. At x = 1.2, the displayed value of z is 2.88. The instrument consistently reads 20% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-magnet-07": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-magnet-08": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. Trial A has y = 0.4 and z ≈ 3. Trial B has x = 1 and z ≈ 5. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-magnet-09": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. Nominal inputs are x = 0.8, y = 0.5. Independently x may deviate by up to 0.2 and y by up to 0.1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-magnet-10": {
    "prompt": "A charged particle follows a circular path perpendicular to a uniform magnetic field. Use x = momentum per unit charge T·m, y = field T and z = orbit radius m. A sensor displays D = k·z + 8 with an unknown constant k. A calibration run at x = 0.8, y = 0.4 displays 12. The next display is 14.6667. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-t26-04-01": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. For x = 40, y = 3, find z."
  },
  "p04-t26-04-02": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. At y = 3, z ≈ 36. Which x fits?"
  },
  "p04-t26-04-03": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. Keep x = 60 and change y from 2 to 4. Find the ratio of final z to initial z."
  },
  "p04-t26-04-04": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. Start at x = 60, y = 3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-t26-04-05": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. A trial changes from (100, 2) to (40, 6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-t26-04-06": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. At x = 120, the displayed value of z is 39.6. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-t26-04-07": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-t26-04-08": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. Trial A has y = 4 and z ≈ 48. Trial B has x = 100 and z ≈ 70. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-t26-04-09": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. Nominal inputs are x = 80, y = 5. Independently x may deviate by up to 20 and y by up to 1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-t26-04-10": {
    "prompt": "A single loop of fixed area lies normal to a uniformly changing magnetic field. Use x = area cm², y = field change rate T/s and z = induced emf magnitude mV. A sensor displays D = k·z + 4 with an unknown constant k. A calibration run at x = 80, y = 4 displays 100. The next display is 172. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-t29-03-01": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. For x = 0.5, y = 3.6, find z.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. x = 0.5, y = 3.6 gives z ≈ 0.138889."
  },
  "p04-t29-03-02": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. At y = 1.8, z ≈ 0.333333. Which x fits?",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. Test the proposed first inputs. x = 0.2, y = 1.8 gives z ≈ 0.111111. x = 0.3, y = 1.8 gives z ≈ 0.166667. x = 0.4, y = 1.8 gives z ≈ 0.222222. x = 0.6, y = 1.8 gives z ≈ 0.333333."
  },
  "p04-t29-03-03": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. Keep x = 0.3 and change y from 1.2 to 2.4. Find the ratio of final z to initial z.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. x = 0.3, y = 1.2 gives z ≈ 0.25. x = 0.3, y = 2.4 gives z ≈ 0.125. Divide the second result by the first to get 0.5."
  },
  "p04-t29-03-04": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. Start at x = 0.3, y = 1.8. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. x = 0.3, y = 1.8 gives z ≈ 0.166667. x = 0.6, y = 1.8 gives z ≈ 0.333333. x = 0.3, y = 3.6 gives z ≈ 0.0833333. Compare each new output with 0.166667."
  },
  "p04-t29-03-05": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. A trial changes from (0.5, 1.2) to (0.2, 3.6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. x = 0.5, y = 1.2 gives z ≈ 0.416667. x = 0.2, y = 3.6 gives z ≈ 0.0555556. Use 100(final − initial)/initial = -86.6667%."
  },
  "p04-t29-03-06": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. At x = 0.6, the displayed value of z is 0.16. The instrument consistently reads 20% below the true value. Which y fits the corrected result? Allow for rounding.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. Divide the reading by 0.8 to get z ≈ 0.2. Substitute each proposed y. x = 0.6, y = 1.2 gives z ≈ 0.5. x = 0.6, y = 1.8 gives z ≈ 0.333333. x = 0.6, y = 3 gives z ≈ 0.2. x = 0.6, y = 4.2 gives z ≈ 0.142857."
  },
  "p04-t29-03-07": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. x = 0.2, y = 2.4 gives z ≈ 0.0833333. x = 0.4, y = 4.2 gives z ≈ 0.0952381. x = 0.6, y = 1.8 gives z ≈ 0.333333. x = 0.7, y = 3.6 gives z ≈ 0.194444. The reported value for (0.2, 2.4) is 20% too high."
  },
  "p04-t29-03-08": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. Trial A has y = 2.4 and z ≈ 0.125. Trial B has x = 0.5 and z ≈ 0.416667. A third trial takes x from A and y from B. Predict its z to the precision of the choices.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. Recover x from A and y from B. x = 0.3, y = 2.4 gives z ≈ 0.125. x = 0.5, y = 1.2 gives z ≈ 0.416667. Recombine the recovered inputs. x = 0.3, y = 1.2 gives z ≈ 0.25."
  },
  "p04-t29-03-09": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. Nominal inputs are x = 0.4, y = 3. Independently x may deviate by up to 0.1 and y by up to 0.6. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. The model is monotone in each input here. Check the four corners. x = 0.3, y = 2.4 gives z ≈ 0.125. x = 0.3, y = 3.6 gives z ≈ 0.0833333. x = 0.5, y = 2.4 gives z ≈ 0.208333. x = 0.5, y = 3.6 gives z ≈ 0.138889. Nominal z ≈ 0.133333. Compute 100(max − min)/nominal = 93.75%."
  },
  "p04-t29-03-10": {
    "prompt": "Light enters transparent glass from air of index 1. Use x = sine of incidence, y = glass index and z = sine of refraction. A sensor displays D = k·z + 0.5 with an unknown constant k. A calibration run at x = 0.4, y = 2.4 displays 0.75. The next display is 0.571429. Which (x, y) pair produced it? Allow for rounding.",
    "solution": "Snell’s law equates the incident sine to the glass index times the refracted sine. x = 0.4, y = 2.4 gives z ≈ 0.166667. Subtract 0.5 before dividing by this output to obtain k ≈ 1.5. The second display implies z ≈ 0.047619. x = 0.2, y = 1.8 gives z ≈ 0.111111. x = 0.7, y = 1.2 gives z ≈ 0.583333. x = 0.4, y = 4.2 gives z ≈ 0.0952381. x = 0.2, y = 4.2 gives z ≈ 0.047619."
  },
  "p04-t29-05-01": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. For x = 12.5, y = 3.5, find z."
  },
  "p04-t29-05-02": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. At y = 1.5, z ≈ 0.2. Which x fits?"
  },
  "p04-t29-05-03": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. Keep x = 7.5 and change y from 1 to 2. Find the ratio of final z to initial z."
  },
  "p04-t29-05-04": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. Start at x = 7.5, y = 1.5. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-t29-05-05": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. A trial changes from (12.5, 1) to (5, 3) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-t29-05-06": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. At x = 15, the displayed value of z is 0.183333. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-t29-05-07": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-t29-05-08": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. Trial A has y = 2 and z ≈ 0.133333. Trial B has x = 12.5 and z ≈ 0.08. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-t29-05-09": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. Nominal inputs are x = 10, y = 2.5. Independently x may deviate by up to 2.5 and y by up to 0.5. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-t29-05-10": {
    "prompt": "Light meets a boundary from the denser side. Use x = higher refractive index, y = lower refractive index and z = sine of critical angle. A sensor displays D = k·z + 0.9 with an unknown constant k. A calibration run at x = 10, y = 2 displays 1.5. The next display is 1.95. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-t29-07-01": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. For x = 50, y = 1.2, find z."
  },
  "p04-t29-07-02": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. At y = 1.8, z ≈ 25. Which x fits?"
  },
  "p04-t29-07-03": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. Keep x = 30 and change y from 1.2 to 2.4. Find the ratio of final z to initial z."
  },
  "p04-t29-07-04": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. Start at x = 30, y = 1.8. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-t29-07-05": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. A trial changes from (50, 1.2) to (20, 3.6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-t29-07-06": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. At x = 60, the displayed value of z is 10.3125. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-t29-07-07": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-t29-07-08": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. Trial A has y = 2.4 and z ≈ 21.4286. Trial B has x = 50 and z ≈ 7.8125. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-t29-07-09": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. Nominal inputs are x = 40, y = 3. Independently x may deviate by up to 10 and y by up to 0.6. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-t29-07-10": {
    "prompt": "An ideal symmetric biconvex lens is in air. Use x = radius magnitude cm, y = glass index and z = focal length cm. A sensor displays D = k·z + 5 with an unknown constant k. A calibration run at x = 40, y = 2.4 displays 47.8571. The next display is 305. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-optwave-01": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. For x = 5, y = 300, find z."
  },
  "p04-optwave-02": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. At y = 300, z ≈ 13.3333. Which x fits?"
  },
  "p04-optwave-03": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. Keep x = 3 and change y from 200 to 400. Find the ratio of final z to initial z."
  },
  "p04-optwave-04": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. Start at x = 3, y = 300. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-optwave-05": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. A trial changes from (5, 200) to (2, 600) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-optwave-06": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. At x = 6, the displayed value of z is 33. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-optwave-07": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-optwave-08": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. Trial A has y = 400 and z ≈ 7.5. Trial B has x = 5 and z ≈ 25. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-optwave-09": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. Nominal inputs are x = 4, y = 500. Independently x may deviate by up to 1 and y by up to 100. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-optwave-10": {
    "prompt": "Monochromatic coherent sources have a path difference in air. Use x = path difference μm, y = wavelength nm and z = unwrapped phase difference in cycles. A sensor displays D = k·z + 2 with an unknown constant k. A calibration run at x = 4, y = 400 displays 32. The next display is 20. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-dual-01": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. For x = 600, y = 200, find z."
  },
  "p04-dual-02": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. At y = 300, z ≈ 442. Which x fits?"
  },
  "p04-dual-03": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. Keep x = 300 and change y from 200 to 400. Find the ratio of final z to initial z."
  },
  "p04-dual-04": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. Start at x = 300, y = 300. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-dual-05": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. A trial changes from (500, 200) to (200, 600) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-dual-06": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. At x = 600, the displayed value of z is 716.04. The instrument consistently reads 10% below the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-dual-07": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-dual-08": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. Trial A has y = 400 and z ≈ 497.25. Trial B has x = 500 and z ≈ 1657.5. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-dual-09": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. Nominal inputs are x = 400, y = 500. Independently x may deviate by up to 100 and y by up to 100. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-dual-10": {
    "prompt": "A photon has momentum h/λ. Use h = 6.63 × 10⁻³⁴ J·s. Use x = number of identical collinear photons, y = wavelength nm and z = total momentum in 10⁻²⁷ kg·m/s. A sensor displays D = k·z + 8 with an unknown constant k. A calibration run at x = 400, y = 400 displays 1997. The next display is 1201.4. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-t19-01-01": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. For x = 60, y = 5, find z."
  },
  "p04-t19-01-02": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. At y = 3, z ≈ 20.3. Which x fits?"
  },
  "p04-t19-01-03": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. Keep x = 30 and change y from 2 to 4. Find the ratio of final z to initial z."
  },
  "p04-t19-01-04": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. Start at x = 30, y = 3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-t19-01-05": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. A trial changes from (50, 2) to (20, 6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-t19-01-06": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. At x = 60, the displayed value of z is 48.24. The instrument consistently reads 20% below the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-t19-01-07": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-t19-01-08": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. Trial A has y = 4 and z ≈ 30.4. Trial B has x = 50 and z ≈ 50.7. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-t19-01-09": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. Nominal inputs are x = 40, y = 5. Independently x may deviate by up to 10 and y by up to 1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-t19-01-10": {
    "prompt": "A vernier calliper with least count 0.1 mm measures the internal diameter of a vessel. Zero error is absent. Use x = main reading mm, y = coinciding vernier division and z = internal diameter mm. A sensor displays D = k·z + 4 with an unknown constant k. A calibration run at x = 40, y = 4 displays 84.8. The next display is 45.4. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-motion-06-01": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. For x = 15, y = 12, find z."
  },
  "p04-n-motion-06-02": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. At y = 9, z ≈ 13.8462. Which x fits?"
  },
  "p04-n-motion-06-03": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. Keep x = 15 and change y from 6 to 12. Find the ratio of final z to initial z."
  },
  "p04-n-motion-06-04": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. Start at x = 15, y = 9. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-motion-06-05": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. A trial changes from (25, 6) to (10, 18) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-motion-06-06": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. At x = 30, the displayed value of z is 11. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-motion-06-07": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-motion-06-08": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. Trial A has y = 12 and z ≈ 13.3333. Trial B has x = 25 and z ≈ 22.8261. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-motion-06-09": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. Nominal inputs are x = 20, y = 15. Independently x may deviate by up to 5 and y by up to 3. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-motion-06-10": {
    "prompt": "A rider covers two equal distances at different constant speeds without stopping. Use x = first speed km/h, y = second speed km/h and z = average speed km/h. A sensor displays D = k·z + 3 with an unknown constant k. A calibration run at x = 20, y = 12 displays 25.5. The next display is 18.3659. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-forces-07-01": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. For x = 200, y = 0.02, find z."
  },
  "p04-n-forces-07-02": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. At y = 0.015, z ≈ 4.5. Which x fits?"
  },
  "p04-n-forces-07-03": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. Keep x = 300 and change y from 0.01 to 0.02. Find the ratio of final z to initial z."
  },
  "p04-n-forces-07-04": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. Start at x = 300, y = 0.015. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-forces-07-05": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. A trial changes from (500, 0.01) to (200, 0.03) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-forces-07-06": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. At x = 600, the displayed value of z is 6.6. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-forces-07-07": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-forces-07-08": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. Trial A has y = 0.02 and z ≈ 12. Trial B has x = 500 and z ≈ 17.5. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-forces-07-09": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. Nominal inputs are x = 400, y = 0.025. Independently x may deviate by up to 100 and y by up to 0.005. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-forces-07-10": {
    "prompt": "A trolley rolls at constant speed. Model rolling resistance as a constant fraction of normal load. Use x = normal load N, y = rolling resistance coefficient and z = towing force N. A sensor displays D = k·z + 9 with an unknown constant k. A calibration run at x = 400, y = 0.02 displays 21. The next display is 36. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-work-08-01": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. For x = 3.5, y = 0.4, find z."
  },
  "p04-n-work-08-02": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. At y = 0.6, z ≈ 45. Which x fits?"
  },
  "p04-n-work-08-03": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. Keep x = 1.5 and change y from 0.4 to 0.8. Find the ratio of final z to initial z."
  },
  "p04-n-work-08-04": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. Start at x = 1.5, y = 0.6. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-work-08-05": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. A trial changes from (2.5, 0.4) to (1, 1.2) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-work-08-06": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. At x = 3, the displayed value of z is 90. The instrument consistently reads 20% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-work-08-07": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-work-08-08": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. Trial A has y = 0.8 and z ≈ 60. Trial B has x = 2.5 and z ≈ 87.5. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-work-08-09": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. Nominal inputs are x = 2, y = 1. Independently x may deviate by up to 0.5 and y by up to 0.2. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-work-08-10": {
    "prompt": "A string carries a small mass in a vertical circle at the minimum speed for taut motion at the top. Take g = 10 m/s². Use x = radius m, y = mass kg and z = kinetic energy at the bottom J. A sensor displays D = k·z + 7 with an unknown constant k. A calibration run at x = 2, y = 0.8 displays 107. The next display is 100.75. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-spin-08-01": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. For x = 70, y = 0.7, find z."
  },
  "p04-n-spin-08-02": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. At y = 0.3, z ≈ 12. Which x fits?"
  },
  "p04-n-spin-08-03": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. Keep x = 30 and change y from 0.2 to 0.4. Find the ratio of final z to initial z."
  },
  "p04-n-spin-08-04": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. Start at x = 30, y = 0.3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-spin-08-05": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. A trial changes from (50, 0.2) to (20, 0.6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-spin-08-06": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. At x = 60, the displayed value of z is 39.6. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-spin-08-07": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-spin-08-08": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. Trial A has y = 0.4 and z ≈ 48. Trial B has x = 50 and z ≈ 70. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-spin-08-09": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. Nominal inputs are x = 40, y = 0.5. Independently x may deviate by up to 10 and y by up to 0.1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-spin-08-10": {
    "prompt": "A horizontal weightless lever balances a load with a force 0.5 m from its pivot. Both pulls are vertical on opposite sides. Use x = load N, y = load arm m and z = balancing force N. A sensor displays D = k·z + 4 with an unknown constant k. A calibration run at x = 40, y = 0.4 displays 84. The next display is 144. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-therm-01-01": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. For x = 60, y = 5, find z.",
    "options": [
      "12.5",
      "20",
      "10",
      "2.5"
    ],
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. x = 60, y = 5 gives z ≈ 10."
  },
  "p04-n-therm-01-02": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. At y = 3, z ≈ 16.6667. Which x fits?",
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. Test the proposed first inputs. x = 20, y = 3 gives z ≈ 3.33333. x = 30, y = 3 gives z ≈ 6.66667. x = 40, y = 3 gives z ≈ 10. x = 60, y = 3 gives z ≈ 16.6667."
  },
  "p04-n-therm-01-03": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. Keep x = 30 and change y from 2 to 4. Find the ratio of final z to initial z.",
    "options": [
      "2",
      "1",
      "4",
      "0.5"
    ],
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. x = 30, y = 2 gives z ≈ 10. x = 30, y = 4 gives z ≈ 5. Divide the second result by the first to get 0.5."
  },
  "p04-n-therm-01-04": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. Start at x = 30, y = 3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?",
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. x = 30, y = 3 gives z ≈ 6.66667. x = 60, y = 3 gives z ≈ 16.6667. x = 30, y = 6 gives z ≈ 3.33333. Compare each new output with 6.66667."
  },
  "p04-n-therm-01-05": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. A trial changes from (50, 2) to (20, 6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase.",
    "options": [
      "-91.6667",
      "91.6667",
      "-1100",
      "8.33333"
    ],
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. x = 50, y = 2 gives z ≈ 20. x = 20, y = 6 gives z ≈ 1.66667. Use 100(final − initial)/initial = -91.6667%."
  },
  "p04-n-therm-01-06": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. At x = 60, the displayed value of z is 6.42857. The instrument consistently reads 10% below the true value. Which y fits the corrected result? Allow for rounding.",
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. Divide the reading by 0.9 to get z ≈ 7.14286. Substitute each proposed y. x = 60, y = 2 gives z ≈ 25. x = 60, y = 3 gives z ≈ 16.6667. x = 60, y = 5 gives z ≈ 10. x = 60, y = 7 gives z ≈ 7.14286."
  },
  "p04-n-therm-01-07": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding.",
    "options": [
      "(40, 7) → 5.14286",
      "(70, 6) → 10",
      "(20, 4) → 2.5",
      "(60, 3) → 16.6667"
    ],
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. x = 20, y = 4 gives z ≈ 2.5. x = 40, y = 7 gives z ≈ 4.28571. x = 60, y = 3 gives z ≈ 16.6667. x = 70, y = 6 gives z ≈ 10. The reported value for (40, 7) is 20% too high."
  },
  "p04-n-therm-01-08": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. Trial A has y = 4 and z ≈ 12.5. Trial B has x = 50 and z ≈ 20. A third trial takes x from A and y from B. Predict its z to the precision of the choices.",
    "options": [
      "12.5",
      "25",
      "20",
      "10"
    ],
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. Recover x from A and y from B. x = 60, y = 4 gives z ≈ 12.5. x = 50, y = 2 gives z ≈ 20. Recombine the recovered inputs. x = 60, y = 2 gives z ≈ 25."
  },
  "p04-n-therm-01-09": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. Nominal inputs are x = 40, y = 5. Independently x may deviate by up to 10 and y by up to 1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation.",
    "options": [
      "55.5556",
      "111.111",
      "66.6667",
      "200"
    ],
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. The model is monotone in each input here. Check the four corners. x = 30, y = 4 gives z ≈ 5. x = 30, y = 6 gives z ≈ 3.33333. x = 50, y = 4 gives z ≈ 10. x = 50, y = 6 gives z ≈ 6.66667. Nominal z ≈ 6. Compute 100(max − min)/nominal = 111.111%."
  },
  "p04-n-therm-01-10": {
    "prompt": "A linear thermometer has a zero-degree reading of 10 divisions and is in equilibrium with a bath. Use x = observed reading divisions, y = sensitivity divisions per °C and z = bath temperature °C. A sensor displays D = k·z + 3 with an unknown constant k. A calibration run at x = 40, y = 4 displays 18. The next display is 11. Which (x, y) pair produced it? Allow for rounding.",
    "solution": "At equilibrium both temperatures agree. Remove the offset and divide by sensitivity. x = 40, y = 4 gives z ≈ 7.5. Subtract 3 before dividing by this output to obtain k ≈ 2. The second display implies z ≈ 4. x = 40, y = 2 gives z ≈ 15. x = 50, y = 3 gives z ≈ 13.3333. x = 30, y = 5 gives z ≈ 4. x = 20, y = 7 gives z ≈ 1.42857."
  },
  "p04-n-wave-04-01": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. For x = 6, y = 14, find z."
  },
  "p04-n-wave-04-02": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. At y = 6, z ≈ 8.48528. Which x fits?"
  },
  "p04-n-wave-04-03": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. Keep x = 9 and change y from 4 to 8. Find the ratio of final z to initial z."
  },
  "p04-n-wave-04-04": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. Start at x = 9, y = 6. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-wave-04-05": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. A trial changes from (15, 4) to (6, 12) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-wave-04-06": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. At x = 18, the displayed value of z is 20.283. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-wave-04-07": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-wave-04-08": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. Trial A has y = 8 and z ≈ 19.6977. Trial B has x = 15 and z ≈ 15.5242. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-wave-04-09": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. Nominal inputs are x = 12, y = 10. Independently x may deviate by up to 3 and y by up to 2. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-wave-04-10": {
    "prompt": "Two sinusoidal waves at the same frequency meet in phase quadrature. Use x = first amplitude mm, y = second amplitude mm and z = resultant amplitude mm. A sensor displays D = k·z + 7 with an unknown constant k. A calibration run at x = 12, y = 8 displays 35.8444. The next display is 32.2982. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-nucleus-03-01": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. For x = 240, y = 100, find z."
  },
  "p04-n-nucleus-03-02": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. At y = 60, z ≈ 1.43138. Which x fits?"
  },
  "p04-n-nucleus-03-03": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. Keep x = 120 and change y from 40 to 80. Find the ratio of final z to initial z."
  },
  "p04-n-nucleus-03-04": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. Start at x = 120, y = 60. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-nucleus-03-05": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. A trial changes from (200, 40) to (80, 120) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-nucleus-03-06": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. At x = 240, the displayed value of z is 1.65631. The instrument consistently reads 10% below the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-nucleus-03-07": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-nucleus-03-08": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. Trial A has y = 80 and z ≈ 1.61031. Trial B has x = 200 and z ≈ 1.53362. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-nucleus-03-09": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. Nominal inputs are x = 160, y = 100. Independently x may deviate by up to 40 and y by up to 20. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-nucleus-03-10": {
    "prompt": "For a model mass table, a nuclear mass defect is specified. Use 1 u = 931.5 MeV/c². Use x = total binding energy MeV, y = nucleon number and z = mass defect per nucleon in thousandths of u. A sensor displays D = k·z + 9 with an unknown constant k. A calibration run at x = 160, y = 80 displays 15.4412. The next display is 12.6807. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-mechlab-04-01": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. For x = 0.25, y = 15, find z."
  },
  "p04-n-mechlab-04-02": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. At y = 15, z ≈ 22.5. Which x fits?"
  },
  "p04-n-mechlab-04-03": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. Keep x = 0.15 and change y from 10 to 20. Find the ratio of final z to initial z."
  },
  "p04-n-mechlab-04-04": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. Start at x = 0.15, y = 15. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-mechlab-04-05": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. A trial changes from (0.25, 10) to (0.1, 30) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-mechlab-04-06": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. At x = 0.3, the displayed value of z is 42. The instrument consistently reads 20% below the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-mechlab-04-07": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-mechlab-04-08": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. Trial A has y = 20 and z ≈ 30. Trial B has x = 0.25 and z ≈ 43.75. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-mechlab-04-09": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. Nominal inputs are x = 0.2, y = 25. Independently x may deviate by up to 0.05 and y by up to 5. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-mechlab-04-10": {
    "prompt": "A clean capillary wets completely in a water sample. Use density 1000 kg/m³ and g = 10 m/s². Use x = tube radius mm, y = rise mm and z = inferred surface tension mN/m. A sensor displays D = k·z + 4 with an unknown constant k. A calibration run at x = 0.2, y = 20 displays 64. The next display is 60.25. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-thermallab-01-01": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. For x = 300, y = 10, find z.",
    "options": [
      "15",
      "90",
      "60",
      "180"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. x = 300, y = 10 gives z ≈ 60."
  },
  "p04-n-thermallab-01-02": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. At y = 15, z ≈ 120. Which x fits?",
    "options": [
      "300",
      "400",
      "200",
      "600"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. Test the proposed first inputs. x = 200, y = 15 gives z ≈ 60. x = 300, y = 15 gives z ≈ 90. x = 400, y = 15 gives z ≈ 120. x = 600, y = 15 gives z ≈ 180."
  },
  "p04-n-thermallab-01-03": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. Keep x = 300 and change y from 10 to 20. Find the ratio of final z to initial z.",
    "options": [
      "2",
      "0.5",
      "1",
      "4"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. x = 300, y = 10 gives z ≈ 60. x = 300, y = 20 gives z ≈ 120. Divide the second result by the first to get 2."
  },
  "p04-n-thermallab-01-04": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. Start at x = 300, y = 15. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?",
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. x = 300, y = 15 gives z ≈ 90. x = 600, y = 15 gives z ≈ 180. x = 300, y = 30 gives z ≈ 180. Compare each new output with 90."
  },
  "p04-n-thermallab-01-05": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. A trial changes from (500, 10) to (200, 30) in (x, y). What is the signed percentage change in z? Give a positive value for an increase.",
    "options": [
      "-20",
      "20",
      "120",
      "16.6667"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. x = 500, y = 10 gives z ≈ 100. x = 200, y = 30 gives z ≈ 120. Use 100(final − initial)/initial = 20%."
  },
  "p04-n-thermallab-01-06": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. At x = 600, the displayed value of z is 216. The instrument consistently reads 20% above the true value. Which y fits the corrected result? Allow for rounding.",
    "options": [
      "10",
      "15",
      "25",
      "35"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. Divide the reading by 1.2 to get z ≈ 180. Substitute each proposed y. x = 600, y = 10 gives z ≈ 120. x = 600, y = 15 gives z ≈ 180. x = 600, y = 25 gives z ≈ 300. x = 600, y = 35 gives z ≈ 420."
  },
  "p04-n-thermallab-01-07": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding.",
    "options": [
      "(400, 35) → 280",
      "(700, 30) → 420",
      "(600, 15) → 216",
      "(200, 20) → 80"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. x = 200, y = 20 gives z ≈ 80. x = 400, y = 35 gives z ≈ 280. x = 600, y = 15 gives z ≈ 180. x = 700, y = 30 gives z ≈ 420. The reported value for (600, 15) is 20% too high."
  },
  "p04-n-thermallab-01-08": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. Trial A has y = 20 and z ≈ 120. Trial B has x = 500 and z ≈ 350. A third trial takes x from A and y from B. Predict its z to the precision of the choices.",
    "options": [
      "200",
      "210",
      "350",
      "120"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. Recover x from A and y from B. x = 300, y = 20 gives z ≈ 120. x = 500, y = 35 gives z ≈ 350. Recombine the recovered inputs. x = 300, y = 35 gives z ≈ 210."
  },
  "p04-n-thermallab-01-09": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. Nominal inputs are x = 400, y = 25. Independently x may deviate by up to 100 and y by up to 5. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation.",
    "options": [
      "150",
      "45",
      "90",
      "60"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. The model is monotone in each input here. Check the four corners. x = 300, y = 20 gives z ≈ 120. x = 300, y = 30 gives z ≈ 180. x = 500, y = 20 gives z ≈ 200. x = 500, y = 30 gives z ≈ 300. Nominal z ≈ 200. Compute 100(max − min)/nominal = 90%."
  },
  "p04-n-thermallab-01-10": {
    "prompt": "A resonance tube gives consecutive resonances at the same frequency. Assume constant end correction. Use x = frequency Hz, y = length difference cm and z = sound speed m/s. A sensor displays D = k·z + 8 with an unknown constant k. A calibration run at x = 400, y = 20 displays 488. The next display is 458. Which (x, y) pair produced it? Allow for rounding.",
    "options": [
      "(500, 15)",
      "(200, 15)",
      "(200, 35)",
      "(600, 30)"
    ],
    "solution": "Consecutive resonances differ by half a wavelength. Double the difference, convert to metres and multiply by frequency. x = 400, y = 20 gives z ≈ 160. Subtract 8 before dividing by this output to obtain k ≈ 3. The second display implies z ≈ 150. x = 200, y = 35 gives z ≈ 140. x = 500, y = 15 gives z ≈ 150. x = 600, y = 30 gives z ≈ 360. x = 200, y = 15 gives z ≈ 60."
  },
  "p04-n-lightlab-02-01": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. For x = 30, y = 30, find z."
  },
  "p04-n-lightlab-02-02": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. At y = 15, z ≈ 65. Which x fits?"
  },
  "p04-n-lightlab-02-03": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. Keep x = 30 and change y from 10 to 20. Find the ratio of final z to initial z."
  },
  "p04-n-lightlab-02-04": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. Start at x = 30, y = 15. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-lightlab-02-05": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. A trial changes from (50, 10) to (20, 30) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-lightlab-02-06": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. At x = 60, the displayed value of z is 102. The instrument consistently reads 20% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-lightlab-02-07": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-lightlab-02-08": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. Trial A has y = 20 and z ≈ 40. Trial B has x = 50 and z ≈ 65. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-lightlab-02-09": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. Nominal inputs are x = 40, y = 25. Independently x may deviate by up to 10 and y by up to 5. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-lightlab-02-10": {
    "prompt": "A prism is adjusted for minimum deviation. A ray traverses it symmetrically. Use x = incidence angle degrees, y = prism angle degrees and z = minimum deviation degrees. A sensor displays D = k·z + 4 with an unknown constant k. A calibration run at x = 40, y = 20 displays 154. The next display is 116.5. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-lightlab-03-01": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. For x = 6, y = 7, find z."
  },
  "p04-n-lightlab-03-02": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. At y = 3, z ≈ 1.5. Which x fits?"
  },
  "p04-n-lightlab-03-03": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. Keep x = 6 and change y from 2 to 4. Find the ratio of final z to initial z."
  },
  "p04-n-lightlab-03-04": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. Start at x = 6, y = 3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-lightlab-03-05": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. A trial changes from (10, 2) to (4, 6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-lightlab-03-06": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. At x = 12, the displayed value of z is 1.375. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-lightlab-03-07": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-lightlab-03-08": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. Trial A has y = 4 and z ≈ 1.33333. Trial B has x = 10 and z ≈ 1.7. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-lightlab-03-09": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. Nominal inputs are x = 8, y = 5. Independently x may deviate by up to 2 and y by up to 1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-lightlab-03-10": {
    "prompt": "A travelling microscope views a transparent slab near normal incidence. Use x = apparent thickness mm, y = upward shift of lower face mm and z = refractive index. A sensor displays D = k·z + 2 with an unknown constant k. A calibration run at x = 8, y = 4 displays 5. The next display is 5.5. Which (x, y) pair produced it? Allow for rounding."
  },
  "p04-n-diodelab-01-01": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. For x = 25, y = 6, find z."
  },
  "p04-n-diodelab-01-02": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. At y = 3, z ≈ 6.66667. Which x fits?"
  },
  "p04-n-diodelab-01-03": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. Keep x = 15 and change y from 2 to 4. Find the ratio of final z to initial z."
  },
  "p04-n-diodelab-01-04": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. Start at x = 15, y = 3. In one trial double only x. In another trial reset to the start and double only y. How does z change relative to the start, in that order?"
  },
  "p04-n-diodelab-01-05": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. A trial changes from (25, 2) to (10, 6) in (x, y). What is the signed percentage change in z? Give a positive value for an increase."
  },
  "p04-n-diodelab-01-06": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. At x = 30, the displayed value of z is 6.6. The instrument consistently reads 10% above the true value. Which y fits the corrected result? Allow for rounding."
  },
  "p04-n-diodelab-01-07": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. One entry in this lab record uses the wrong output. Which (x, y) → z entry disagrees with the model? Allow for rounding."
  },
  "p04-n-diodelab-01-08": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. Trial A has y = 4 and z ≈ 3.75. Trial B has x = 25 and z ≈ 12.5. A third trial takes x from A and y from B. Predict its z to the precision of the choices."
  },
  "p04-n-diodelab-01-09": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. Nominal inputs are x = 20, y = 5. Independently x may deviate by up to 5 and y by up to 1. Find the full span of possible z as a percentage of nominal z. Use exact endpoint values, not a linear approximation."
  },
  "p04-n-diodelab-01-10": {
    "prompt": "A forward-biased junction is measured at two close points on its characteristic. Use x = change in voltage mV, y = change in current mA and z = incremental resistance Ω. A sensor displays D = k·z + 6 with an unknown constant k. A calibration run at x = 20, y = 4 displays 21. The next display is 10.2857. Which (x, y) pair produced it? Allow for rounding."
  },
  "c04-t67-04-02": {
    "prompt": "Law illustrated · Which option matches “pure water always 1 to 8 H/O by mass”?",
    "solution": "pure water always 1 to 8 H/O by mass → definite proportions. Distinguish a single compound from two compounds of the same elements and from gas samples."
  },
  "c04-t67-04-05": {
    "options": [
      "ideal mixture pressure sums independent contributions → combining volumes",
      "pure water always 1 to 8 H/O by mass → definite proportions",
      "simple gas volume ratios in reactions at common T,P → Avogadro",
      "same gas volume at common T,P gives equal molecule counts → Dalton partial pressures"
    ],
    "solution": "pure water always 1 to 8 H/O by mass → definite proportions. simple gas volume ratios in reactions at common T,P → combining volumes. same gas volume at common T,P gives equal molecule counts → Avogadro. ideal mixture pressure sums independent contributions → Dalton partial pressures. Distinguish a single compound from two compounds of the same elements and from gas samples."
  },
  "c04-t67-04-06": {
    "options": [
      "mass unchanged in a closed reaction → definite proportions",
      "same gas volume at common T,P gives equal molecule counts → Avogadro",
      "CO and CO₂ compared at fixed C mass → multiple proportions",
      "ideal mixture pressure sums independent contributions → Dalton partial pressures"
    ],
    "solution": "mass unchanged in a closed reaction → conservation of mass. CO and CO₂ compared at fixed C mass → multiple proportions. ideal mixture pressure sums independent contributions → Dalton partial pressures. same gas volume at common T,P gives equal molecule counts → Avogadro. Distinguish a single compound from two compounds of the same elements and from gas samples."
  },
  "c04-t67-04-07": {
    "prompt": "Law illustrated · Which sequence matches these entries in order? (1) same gas volume at common T,P gives equal molecule counts   (2) CO and CO₂ compared at fixed C mass   (3) ideal mixture pressure sums independent contributions",
    "solution": "same gas volume at common T,P gives equal molecule counts → Avogadro. CO and CO₂ compared at fixed C mass → multiple proportions. ideal mixture pressure sums independent contributions → Dalton partial pressures. Distinguish a single compound from two compounds of the same elements and from gas samples."
  },
  "c04-t67-04-08": {
    "prompt": "Law illustrated · Exactly two reported matches are valid. Identify both. (1) same gas volume at common T,P gives equal molecule counts → Avogadro   (2) CO and CO₂ compared at fixed C mass → combining volumes   (3) ideal mixture pressure sums independent contributions → conservation of mass   (4) pure water always 1 to 8 H/O by mass → definite proportions",
    "solution": "same gas volume at common T,P gives equal molecule counts → Avogadro. CO and CO₂ compared at fixed C mass → multiple proportions. ideal mixture pressure sums independent contributions → Dalton partial pressures. pure water always 1 to 8 H/O by mass → definite proportions. Distinguish a single compound from two compounds of the same elements and from gas samples."
  },
  "c04-t67-04-09": {
    "prompt": "Law illustrated · Which sequence matches these entries in order? (1) ideal mixture pressure sums independent contributions   (2) same gas volume at common T,P gives equal molecule counts   (3) simple gas volume ratios in reactions at common T,P   (4) mass unchanged in a closed reaction",
    "solution": "ideal mixture pressure sums independent contributions → Dalton partial pressures. same gas volume at common T,P gives equal molecule counts → Avogadro. simple gas volume ratios in reactions at common T,P → combining volumes. mass unchanged in a closed reaction → conservation of mass. Distinguish a single compound from two compounds of the same elements and from gas samples."
  },
  "c04-t67-04-10": {
    "prompt": "Law illustrated · How many of these six entries need correction? (1) simple gas volume ratios in reactions at common T,P → multiple proportions   (2) pure water always 1 to 8 H/O by mass → definite proportions   (3) same gas volume at common T,P gives equal molecule counts → Avogadro   (4) mass unchanged in a closed reaction → conservation of mass   (5) CO and CO₂ compared at fixed C mass → Dalton partial pressures   (6) ideal mixture pressure sums independent contributions → combining volumes",
    "solution": "simple gas volume ratios in reactions at common T,P → combining volumes. CO and CO₂ compared at fixed C mass → multiple proportions. ideal mixture pressure sums independent contributions → Dalton partial pressures. mass unchanged in a closed reaction → conservation of mass. pure water always 1 to 8 H/O by mass → definite proportions. same gas volume at common T,P gives equal molecule counts → Avogadro. Distinguish a single compound from two compounds of the same elements and from gas samples. The incorrect entries concern simple gas volume ratios in reactions at common T,P, CO and CO₂ compared at fixed C mass, ideal mixture pressure sums independent contributions."
  },
  "c04-t67-06-01": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. For x = 12 and y = 30, what is z?"
  },
  "c04-t67-06-02": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. When y = 40 and z ≈ 2.1077, which value of x fits?"
  },
  "c04-t67-06-03": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. When x = 12 and z ≈ 1.44528, which value of y fits?"
  },
  "c04-t67-06-04": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. At x = 8 the second input changes from 20 to 50. What is the signed change in z (final minus initial)?"
  },
  "c04-t67-06-05": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t67-06-06": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. Two independent samples have (x, y) = (6, 70) and (12, 30). What is the arithmetic mean of their z values?"
  },
  "c04-t67-06-07": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. The reported x is 12.5, which is 25% too high. The true y is 60. Find z after correcting x."
  },
  "c04-t67-06-08": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. A has y = 50 and z ≈ 0.72264. B has x = 14 and z ≈ 2.1077. Predict z using x from A and y from B."
  },
  "c04-t67-06-09": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. The allowed x values are 6 and 12. The allowed y values are 30 and 70. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t67-06-10": {
    "prompt": "Consider a pure elemental sample. Use Nₐ = 6.022 × 10²³ mol⁻¹. Use x = sample mass (g), y = atomic molar mass (g/mol) and z = atom count in units of 10²³. The sum of z across two independent records is 2.00733. One record uses (12, 60). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-t68-05-05": {
    "options": [
      "neutral He failure → 1",
      "ground state n → He⁺",
      "successful two-proton species → electron repulsion",
      "stationary orbit → no radiation in orbit"
    ],
    "solution": "stationary orbit → no radiation in orbit. ground state n → 1. successful two-proton species → He⁺. neutral He failure → electron repulsion. The simple Bohr description assumes one bound electron and quantised stationary levels."
  },
  "c04-t68-05-06": {
    "options": [
      "neutral He failure → electron repulsion",
      "emitted photon energy → initial minus final energy",
      "angular momentum → no radiation in orbit",
      "successful two-proton species → He⁺"
    ],
    "solution": "angular momentum → nh/(2π). emitted photon energy → initial minus final energy. neutral He failure → electron repulsion. successful two-proton species → He⁺. The simple Bohr description assumes one bound electron and quantised stationary levels."
  },
  "c04-t68-05-07": {
    "prompt": "Bohr model or its limits · Which sequence matches these entries in order? (1) successful two-proton species   (2) emitted photon energy   (3) neutral He failure",
    "solution": "successful two-proton species → He⁺. emitted photon energy → initial minus final energy. neutral He failure → electron repulsion. The simple Bohr description assumes one bound electron and quantised stationary levels."
  },
  "c04-t68-05-08": {
    "prompt": "Bohr model or its limits · Exactly two reported matches are valid. Identify both. (1) successful two-proton species → He⁺   (2) stationary orbit → 1   (3) neutral He failure → electron repulsion   (4) emitted photon energy → nh/(2π)",
    "solution": "successful two-proton species → He⁺. stationary orbit → no radiation in orbit. neutral He failure → electron repulsion. emitted photon energy → initial minus final energy. The simple Bohr description assumes one bound electron and quantised stationary levels."
  },
  "c04-t68-05-09": {
    "prompt": "Bohr model or its limits · Which sequence matches these entries in order? (1) ground state n   (2) successful two-proton species   (3) angular momentum   (4) neutral He failure",
    "solution": "ground state n → 1. successful two-proton species → He⁺. angular momentum → nh/(2π). neutral He failure → electron repulsion. The simple Bohr description assumes one bound electron and quantised stationary levels."
  },
  "c04-t78-03-01": {
    "prompt": "Resonance quantity · Which option matches “benzene mean C–C bond order in the Kekulé model”?",
    "solution": "benzene mean C–C bond order in the Kekulé model → 1.5. Average equivalent contributors, keeping total electrons and net charge fixed."
  },
  "c04-t78-03-06": {
    "options": [
      "benzene mean C–C bond order in the Kekulé model → 1.5",
      "benzene π electrons → 4/3",
      "carbonate net charge → −2",
      "nitrate total formal charge → −1"
    ],
    "solution": "benzene mean C–C bond order in the Kekulé model → 1.5. nitrate total formal charge → −1. benzene π electrons → 6. carbonate net charge → −2. Average equivalent contributors, keeping total electrons and net charge fixed."
  },
  "c04-t78-03-09": {
    "prompt": "Resonance quantity · Which sequence matches these entries in order? (1) benzene mean C–C bond order in the Kekulé model   (2) ozone central formal charge   (3) benzene π electrons   (4) carbonate net charge",
    "solution": "benzene mean C–C bond order in the Kekulé model → 1.5. ozone central formal charge → +1. benzene π electrons → 6. carbonate net charge → −2. Average equivalent contributors, keeping total electrons and net charge fixed."
  },
  "c04-t78-03-10": {
    "prompt": "Resonance quantity · How many of these six entries need correction? (1) benzene π electrons → 4/3   (2) carbonate net charge → −2   (3) ozone central formal charge → +1   (4) carbonate mean C–O order → −1   (5) nitrate total formal charge → 1.5   (6) benzene mean C–C bond order in the Kekulé model → 6",
    "solution": "benzene mean C–C bond order in the Kekulé model → 1.5. benzene π electrons → 6. carbonate mean C–O order → 4/3. nitrate total formal charge → −1. ozone central formal charge → +1. carbonate net charge → −2. Average equivalent contributors, keeping total electrons and net charge fixed. The incorrect entries concern benzene mean C–C bond order in the Kekulé model, benzene π electrons, carbonate mean C–O order, nitrate total formal charge."
  },
  "c04-t78-13-01": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). For x = 420 and y = 360, what is z?"
  },
  "c04-t78-13-02": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). When y = 240 and z ≈ 1160, which value of x fits?"
  },
  "c04-t78-13-03": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). When x = 840 and z ≈ 1260, which value of y fits?"
  },
  "c04-t78-13-04": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). At x = 560 the second input changes from 120 to 300. What is the signed change in z (final minus initial)?"
  },
  "c04-t78-13-05": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t78-13-06": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). Two independent samples have (x, y) = (420, 420) and (840, 180). What is the arithmetic mean of their z values?"
  },
  "c04-t78-13-07": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). The reported x is 875, which is 25% too high. The true y is 360. Find z after correcting x."
  },
  "c04-t78-13-08": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). A has y = 300 and z ≈ 540. B has x = 980 and z ≈ 1720. Predict z using x from A and y from B."
  },
  "c04-t78-13-09": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). The allowed x values are 420 and 840. The allowed y values are 180 and 420. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t78-13-10": {
    "prompt": "A gas reaction breaks two bonds of one type and forms one bond of another type per event. Use average bond enthalpies. Use x = each bond broken (kJ/mol), y = bond formed (kJ/mol) and z = reaction enthalpy (kJ/mol). The sum of z across two independent records is 2480. One record uses (840, 360). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-t70-09-01": {
    "prompt": "Thermodynamic criterion · Which option matches “isolated spontaneous change”?",
    "options": [
      "ΔᵣG zero",
      "ΔS total positive",
      "ΔS total negative",
      "ΔG negative"
    ]
  },
  "c04-t70-09-02": {
    "prompt": "Thermodynamic criterion · Which option matches “reversible process”?",
    "options": [
      "ΔᵣG zero",
      "ΔG positive",
      "ΔS total zero",
      "ΔG negative"
    ]
  },
  "c04-t70-09-03": {
    "prompt": "Thermodynamic criterion · Which option matches “impossible net change for isolated system”?",
    "options": [
      "ΔS total negative",
      "ΔᵣG zero",
      "ΔG positive",
      "ΔG negative"
    ]
  },
  "c04-t70-09-04": {
    "prompt": "Thermodynamic criterion · Which option matches “spontaneous direction at fixed T,P”?",
    "options": [
      "ΔS total negative",
      "ΔG negative",
      "ΔS total positive",
      "ΔᵣG zero"
    ],
    "solution": "spontaneous direction at fixed T,P → ΔG negative. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work."
  },
  "c04-t70-09-05": {
    "prompt": "Thermodynamic criterion · Which entry is correctly matched?",
    "options": [
      "nonspontaneous forward direction at fixed T,P → ΔG positive",
      "spontaneous direction at fixed T,P → ΔᵣG zero",
      "fixed T,P reaction equilibrium → ΔS total zero",
      "reversible process → ΔG negative"
    ],
    "solution": "reversible process → ΔS total zero. spontaneous direction at fixed T,P → ΔG negative. fixed T,P reaction equilibrium → ΔᵣG zero. nonspontaneous forward direction at fixed T,P → ΔG positive. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work."
  },
  "c04-t70-09-06": {
    "prompt": "Thermodynamic criterion · One entry is incorrect. Which one needs correcting?",
    "options": [
      "fixed T,P reaction equilibrium → ΔᵣG zero",
      "impossible net change for isolated system → ΔS total negative",
      "isolated spontaneous change → ΔS total zero",
      "nonspontaneous forward direction at fixed T,P → ΔG positive"
    ],
    "solution": "isolated spontaneous change → ΔS total positive. impossible net change for isolated system → ΔS total negative. nonspontaneous forward direction at fixed T,P → ΔG positive. fixed T,P reaction equilibrium → ΔᵣG zero. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work."
  },
  "c04-t70-09-07": {
    "prompt": "Thermodynamic criterion · Which sequence matches these entries in order? (1) fixed T,P reaction equilibrium   (2) impossible net change for isolated system   (3) nonspontaneous forward direction at fixed T,P",
    "options": [
      "ΔS total negative  /  ΔᵣG zero  /  ΔG positive",
      "ΔS total negative  /  ΔG positive  /  ΔᵣG zero",
      "ΔᵣG zero  /  ΔS total negative  /  ΔG positive",
      "ΔᵣG zero  /  ΔG positive  /  ΔS total negative"
    ],
    "solution": "fixed T,P reaction equilibrium → ΔᵣG zero. impossible net change for isolated system → ΔS total negative. nonspontaneous forward direction at fixed T,P → ΔG positive. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work."
  },
  "c04-t70-09-08": {
    "prompt": "Thermodynamic criterion · Exactly two reported matches are valid. Identify both. (1) impossible net change for isolated system → ΔS total negative   (2) nonspontaneous forward direction at fixed T,P → ΔG positive   (3) reversible process → ΔS total positive   (4) fixed T,P reaction equilibrium → ΔG negative",
    "solution": "impossible net change for isolated system → ΔS total negative. nonspontaneous forward direction at fixed T,P → ΔG positive. reversible process → ΔS total zero. fixed T,P reaction equilibrium → ΔᵣG zero. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work."
  },
  "c04-t70-09-09": {
    "prompt": "Thermodynamic criterion · Which sequence matches these entries in order? (1) nonspontaneous forward direction at fixed T,P   (2) isolated spontaneous change   (3) spontaneous direction at fixed T,P   (4) fixed T,P reaction equilibrium",
    "options": [
      "ΔS total positive  /  ΔG positive  /  ΔG negative  /  ΔᵣG zero",
      "ΔS total positive  /  ΔG positive  /  ΔᵣG zero  /  ΔG negative",
      "ΔG positive  /  ΔS total positive  /  ΔG negative  /  ΔᵣG zero",
      "ΔG positive  /  ΔS total positive  /  ΔᵣG zero  /  ΔG negative"
    ],
    "solution": "nonspontaneous forward direction at fixed T,P → ΔG positive. isolated spontaneous change → ΔS total positive. spontaneous direction at fixed T,P → ΔG negative. fixed T,P reaction equilibrium → ΔᵣG zero. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work."
  },
  "c04-t70-09-10": {
    "prompt": "Thermodynamic criterion · How many of these six entries need correction? (1) impossible net change for isolated system → ΔG negative   (2) isolated spontaneous change → ΔG positive   (3) nonspontaneous forward direction at fixed T,P → ΔS total negative   (4) spontaneous direction at fixed T,P → ΔS total zero   (5) fixed T,P reaction equilibrium → ΔᵣG zero   (6) reversible process → ΔS total positive",
    "solution": "nonspontaneous forward direction at fixed T,P → ΔG positive. impossible net change for isolated system → ΔS total negative. spontaneous direction at fixed T,P → ΔG negative. reversible process → ΔS total zero. isolated spontaneous change → ΔS total positive. fixed T,P reaction equilibrium → ΔᵣG zero. Apply the second law to system plus surroundings. Use Gibbs energy for constant temperature and pressure with only PV work. The incorrect entries concern nonspontaneous forward direction at fixed T,P, impossible net change for isolated system, spontaneous direction at fixed T,P, reversible process, isolated spontaneous change."
  },
  "c04-t74-08-01": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). For x = 60 and y = 3, what is z?"
  },
  "c04-t74-08-02": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). When y = 2 and z ≈ 105, which value of x fits?"
  },
  "c04-t74-08-03": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). When x = 180 and z ≈ 120, which value of y fits?"
  },
  "c04-t74-08-04": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). At x = 120 the second input changes from 1 to 2.5. What is the signed change in z (final minus initial)?"
  },
  "c04-t74-08-05": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t74-08-06": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). Two independent samples have (x, y) = (90, 3.5) and (180, 1.5). What is the arithmetic mean of their z values?"
  },
  "c04-t74-08-07": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). The reported x is 187.5, which is 25% too high. The true y is 3. Find z after correcting x."
  },
  "c04-t74-08-08": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). A has y = 2.5 and z ≈ 36. B has x = 210 and z ≈ 105. Predict z using x from A and y from B."
  },
  "c04-t74-08-09": {
    "prompt": "A dilute solute dissociates without association. A colligative measurement ignores dissociation. Use x = true molar mass (g/mol), y = van ’t Hoff factor and z = apparent molar mass (g/mol). The allowed x values are 90 and 180. The allowed y values are 1.5 and 3.5. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t72-01-01": {
    "prompt": "Closed reversible system · Which option matches “dynamic equilibrium”?",
    "options": [
      "net reverse reaction",
      "K",
      "net forward reaction",
      "equal nonzero opposite rates"
    ],
    "solution": "dynamic equilibrium → equal nonzero opposite rates. Equality of rates does not imply equality of concentrations."
  },
  "c04-t72-01-02": {
    "options": [
      "equal nonzero opposite rates",
      "allowed",
      "equilibrium reached faster",
      "net forward reaction"
    ]
  },
  "c04-t72-01-03": {
    "options": [
      "net reverse reaction",
      "equilibrium reached faster",
      "equal nonzero opposite rates",
      "allowed"
    ]
  },
  "c04-t72-01-04": {
    "options": [
      "K",
      "net forward reaction",
      "net reverse reaction",
      "equal nonzero opposite rates"
    ]
  },
  "c04-t72-01-05": {
    "options": [
      "before equilibrium with Q below K → net forward reaction",
      "unequal constant concentrations at equilibrium → K",
      "equilibrium quotient → equilibrium reached faster",
      "catalyst at fixed T → allowed"
    ],
    "solution": "before equilibrium with Q below K → net forward reaction. equilibrium quotient → K. catalyst at fixed T → equilibrium reached faster. unequal constant concentrations at equilibrium → allowed. Equality of rates does not imply equality of concentrations."
  },
  "c04-t72-01-06": {
    "options": [
      "catalyst at fixed T → equilibrium reached faster",
      "dynamic equilibrium → equal nonzero opposite rates",
      "unequal constant concentrations at equilibrium → net forward reaction",
      "Q above K → net reverse reaction"
    ],
    "solution": "dynamic equilibrium → equal nonzero opposite rates. Q above K → net reverse reaction. unequal constant concentrations at equilibrium → allowed. catalyst at fixed T → equilibrium reached faster. Equality of rates does not imply equality of concentrations."
  },
  "c04-t72-01-07": {
    "prompt": "Closed reversible system · Which sequence matches these entries in order? (1) catalyst at fixed T   (2) Q above K   (3) unequal constant concentrations at equilibrium",
    "options": [
      "equilibrium reached faster  /  net reverse reaction  /  allowed",
      "net reverse reaction  /  equilibrium reached faster  /  allowed",
      "net reverse reaction  /  allowed  /  equilibrium reached faster",
      "equilibrium reached faster  /  allowed  /  net reverse reaction"
    ],
    "solution": "catalyst at fixed T → equilibrium reached faster. Q above K → net reverse reaction. unequal constant concentrations at equilibrium → allowed. Equality of rates does not imply equality of concentrations."
  },
  "c04-t72-01-08": {
    "prompt": "Closed reversible system · Exactly two reported matches are valid. Identify both. (1) Q above K → equal nonzero opposite rates   (2) before equilibrium with Q below K → net forward reaction   (3) unequal constant concentrations at equilibrium → allowed   (4) catalyst at fixed T → K",
    "solution": "Q above K → net reverse reaction. before equilibrium with Q below K → net forward reaction. unequal constant concentrations at equilibrium → allowed. catalyst at fixed T → equilibrium reached faster. Equality of rates does not imply equality of concentrations."
  },
  "c04-t72-01-09": {
    "prompt": "Closed reversible system · Which sequence matches these entries in order? (1) unequal constant concentrations at equilibrium   (2) catalyst at fixed T   (3) equilibrium quotient   (4) dynamic equilibrium",
    "options": [
      "allowed  /  equilibrium reached faster  /  equal nonzero opposite rates  /  K",
      "equilibrium reached faster  /  allowed  /  K  /  equal nonzero opposite rates",
      "allowed  /  equilibrium reached faster  /  K  /  equal nonzero opposite rates",
      "equilibrium reached faster  /  allowed  /  equal nonzero opposite rates  /  K"
    ],
    "solution": "unequal constant concentrations at equilibrium → allowed. catalyst at fixed T → equilibrium reached faster. equilibrium quotient → K. dynamic equilibrium → equal nonzero opposite rates. Equality of rates does not imply equality of concentrations."
  },
  "c04-t72-01-10": {
    "prompt": "Closed reversible system · How many of these six entries need correction? (1) before equilibrium with Q below K → K   (2) equilibrium quotient → equal nonzero opposite rates   (3) Q above K → allowed   (4) catalyst at fixed T → net forward reaction   (5) dynamic equilibrium → net reverse reaction   (6) unequal constant concentrations at equilibrium → equilibrium reached faster",
    "solution": "unequal constant concentrations at equilibrium → allowed. catalyst at fixed T → equilibrium reached faster. before equilibrium with Q below K → net forward reaction. equilibrium quotient → K. dynamic equilibrium → equal nonzero opposite rates. Q above K → net reverse reaction. Equality of rates does not imply equality of concentrations. The incorrect entries concern unequal constant concentrations at equilibrium, catalyst at fixed T, before equilibrium with Q below K, equilibrium quotient, dynamic equilibrium, Q above K."
  },
  "c04-t72-06-01": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which option matches “add N₂ at fixed T,V, change in Qp”?"
  },
  "c04-t72-06-02": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which option matches “remove H₂ at fixed T,V, change in Qp”?"
  },
  "c04-t72-06-03": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which option matches “compress isothermally, reaction direction”?"
  },
  "c04-t72-06-04": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which option matches “raise temperature, change in K”?"
  },
  "c04-t72-06-05": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which entry is correctly matched?"
  },
  "c04-t72-06-06": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t72-06-07": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which sequence matches these entries in order? (1) add catalyst, kinetic effect   (2) compress isothermally, reaction direction   (3) add inert gas at fixed T,V, change in Qp"
  },
  "c04-t72-06-08": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Exactly two reported matches are valid. Identify both. (1) add inert gas at fixed T,V, change in Qp → smaller K   (2) remove H₂ at fixed T,V, change in Qp → Qp increases   (3) add catalyst, kinetic effect → Qp decreases   (4) compress isothermally, reaction direction → net formation of ammonia"
  },
  "c04-t72-06-09": {
    "prompt": "N₂ + 3H₂ ⇌ 2NH₃, exothermic forward, ideal gases · Which sequence matches these entries in order? (1) add inert gas at fixed T,V, change in Qp   (2) add catalyst, kinetic effect   (3) raise temperature, change in K   (4) add N₂ at fixed T,V, change in Qp"
  },
  "c04-t73-01-01": {
    "prompt": "Aqueous solute classification · Which option matches “NaCl”?"
  },
  "c04-t73-01-02": {
    "prompt": "Aqueous solute classification · Which option matches “CaCl₂”?"
  },
  "c04-t73-01-03": {
    "prompt": "Aqueous solute classification · Which option matches “acetic acid”?"
  },
  "c04-t73-01-04": {
    "prompt": "Aqueous solute classification · Which option matches “NH₃”?"
  },
  "c04-t73-01-05": {
    "prompt": "Aqueous solute classification · Which entry is correctly matched?"
  },
  "c04-t73-01-06": {
    "prompt": "Aqueous solute classification · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t73-01-07": {
    "prompt": "Aqueous solute classification · Which sequence matches these entries in order? (1) sucrose   (2) acetic acid   (3) H₂SO₄"
  },
  "c04-t73-01-08": {
    "prompt": "Aqueous solute classification · Exactly two reported matches are valid. Identify both. (1) CaCl₂ → strong 1 to 2 electrolyte   (2) sucrose → strong 1 to 1 electrolyte   (3) H₂SO₄ → diprotic acid with strong first step   (4) acetic acid → weak base"
  },
  "c04-t73-01-09": {
    "prompt": "Aqueous solute classification · Which sequence matches these entries in order? (1) NH₃   (2) NaCl   (3) H₂SO₄   (4) sucrose"
  },
  "c04-t73-01-10": {
    "prompt": "Aqueous solute classification · How many of these six entries need correction? (1) CaCl₂ → neutral nonelectrolyte   (2) acetic acid → strong 1 to 2 electrolyte   (3) NaCl → weak acid   (4) H₂SO₄ → strong 1 to 1 electrolyte   (5) NH₃ → diprotic acid with strong first step   (6) sucrose → weak base"
  },
  "c04-t73-02-01": {
    "prompt": "Acid–base role · Which option matches “proton donor definition”?",
    "solution": "proton donor definition → Brønsted acid. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-02": {
    "prompt": "Acid–base role · Which option matches “proton acceptor”?",
    "solution": "proton acceptor → Brønsted base. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-03": {
    "prompt": "Acid–base role · Which option matches “pair acceptor”?",
    "solution": "pair acceptor → Lewis acid. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-04": {
    "prompt": "Acid–base role · Which option matches “pair donor”?",
    "solution": "pair donor → Lewis base. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-05": {
    "options": [
      "NH₃ conjugate acid → Lewis base",
      "HCl conjugate base → NH₄⁺",
      "proton acceptor → Brønsted base",
      "pair donor → Cl⁻"
    ],
    "solution": "proton acceptor → Brønsted base. pair donor → Lewis base. HCl conjugate base → Cl⁻. NH₃ conjugate acid → NH₄⁺. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-06": {
    "options": [
      "NH₃ conjugate acid → Brønsted base",
      "proton donor definition → Brønsted acid",
      "HCl conjugate base → Cl⁻",
      "pair acceptor → Lewis acid"
    ],
    "solution": "proton donor definition → Brønsted acid. pair acceptor → Lewis acid. NH₃ conjugate acid → NH₄⁺. HCl conjugate base → Cl⁻. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-07": {
    "prompt": "Acid–base role · Which sequence matches these entries in order? (1) HCl conjugate base   (2) pair acceptor   (3) NH₃ conjugate acid",
    "solution": "HCl conjugate base → Cl⁻. pair acceptor → Lewis acid. NH₃ conjugate acid → NH₄⁺. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-08": {
    "prompt": "Acid–base role · Exactly two reported matches are valid. Identify both. (1) HCl conjugate base → Brønsted acid   (2) pair acceptor → Lewis acid   (3) proton acceptor → Lewis base   (4) NH₃ conjugate acid → NH₄⁺",
    "solution": "HCl conjugate base → Cl⁻. pair acceptor → Lewis acid. proton acceptor → Brønsted base. NH₃ conjugate acid → NH₄⁺. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-09": {
    "prompt": "Acid–base role · Which sequence matches these entries in order? (1) NH₃ conjugate acid   (2) pair donor   (3) HCl conjugate base   (4) proton donor definition",
    "solution": "NH₃ conjugate acid → NH₄⁺. pair donor → Lewis base. HCl conjugate base → Cl⁻. proton donor definition → Brønsted acid. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour."
  },
  "c04-t73-02-10": {
    "prompt": "Acid–base role · How many of these six entries need correction? (1) proton acceptor → Cl⁻   (2) proton donor definition → Lewis base   (3) pair donor → Brønsted base   (4) HCl conjugate base → Lewis acid   (5) pair acceptor → Brønsted acid   (6) NH₃ conjugate acid → NH₄⁺",
    "solution": "pair donor → Lewis base. proton acceptor → Brønsted base. HCl conjugate base → Cl⁻. pair acceptor → Lewis acid. proton donor definition → Brønsted acid. NH₃ conjugate acid → NH₄⁺. Track protons for Brønsted behaviour and electron pairs for Lewis behaviour. The incorrect entries concern pair donor, proton acceptor, HCl conjugate base, pair acceptor, proton donor definition."
  },
  "c04-t73-03-01": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. For x = 2.5 and y = 3, what is z?"
  },
  "c04-t73-03-02": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. When y = 4 and z ≈ 0.25, which value of x fits?"
  },
  "c04-t73-03-03": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. When x = 3 and z ≈ 1, which value of y fits?"
  },
  "c04-t73-03-04": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. At x = 2 the second input changes from 2 to 5. What is the signed change in z (final minus initial)?"
  },
  "c04-t73-03-05": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t73-03-06": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. Two independent samples have (x, y) = (1.5, 7) and (3, 3). What is the arithmetic mean of their z values?"
  },
  "c04-t73-03-07": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. The reported x is 3.125, which is 25% too high. The true y is 6. Find z after correcting x."
  },
  "c04-t73-03-08": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. A has y = 5 and z ≈ 0.3. B has x = 3.5 and z ≈ 0.875. Predict z using x from A and y from B."
  },
  "c04-t73-03-09": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. The allowed x values are 1.5 and 3. The allowed y values are 3 and 7. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t73-03-10": {
    "prompt": "An aqueous sample has known Kw at its temperature. Use ideal concentrations. Use x = Kw in units of 10⁻¹⁴ M², y = hydronium in units of 10⁻⁷ M and z = hydroxide in units of 10⁻⁷ M. The sum of z across two independent records is 0.785714. One record uses (3, 6). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-t73-10-01": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. For x = 5 and y = 12, what is z?"
  },
  "c04-t73-10-02": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. When y = 8 and z ≈ 192, which value of x fits?"
  },
  "c04-t73-10-03": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. When x = 6 and z ≈ 96, which value of y fits?"
  },
  "c04-t73-10-04": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. At x = 4 the second input changes from 4 to 10. What is the signed change in z (final minus initial)?"
  },
  "c04-t73-10-05": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t73-10-06": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. Two independent samples have (x, y) = (3, 14) and (6, 6). What is the arithmetic mean of their z values?"
  },
  "c04-t73-10-07": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. The reported x is 6.25, which is 25% too high. The true y is 12. Find z after correcting x."
  },
  "c04-t73-10-08": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. A has y = 10 and z ≈ 300. B has x = 7 and z ≈ 448. Predict z using x from A and y from B."
  },
  "c04-t73-10-09": {
    "prompt": "For a saturated solution of AB₂, use the measured equilibrium ion concentrations. Use x = [A²⁺] (mmol/L), y = [B⁻] (mmol/L) and z = Ksp in units of 10⁻⁹ M³. The allowed x values are 3 and 6. The allowed y values are 6 and 14. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t76-06-01": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. For x = 60 and y = 70, what is z?"
  },
  "c04-t76-06-02": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. When y = 40 and z ≈ 220, which value of x fits?"
  },
  "c04-t76-06-03": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. When x = 120 and z ≈ 220, which value of y fits?"
  },
  "c04-t76-06-04": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. At x = 80 the second input changes from 20 to 50. What is the signed change in z (final minus initial)?"
  },
  "c04-t76-06-05": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t76-06-06": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. Two independent samples have (x, y) = (60, 70) and (120, 30). What is the arithmetic mean of their z values?"
  },
  "c04-t76-06-07": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. The reported x is 125, which is 25% too high. The true y is 60. Find z after correcting x."
  },
  "c04-t76-06-08": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. A has y = 50 and z ≈ 160. B has x = 140 and z ≈ 220. Predict z using x from A and y from B."
  },
  "c04-t76-06-09": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. The allowed x values are 60 and 120. The allowed y values are 30 and 70. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t76-06-10": {
    "prompt": "At infinite dilution AB₂ dissociates into A²⁺ and two B⁻. All conductivities are in S cm²/mol. Use x = limiting A²⁺ contribution, y = limiting B⁻ contribution per ion and z = limiting molar conductivity. The sum of z across two independent records is 420. One record uses (120, 60). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-t75-03-01": {
    "prompt": "Kinetic prediction · Which option matches “double A at fixed k for k[A]²”?"
  },
  "c04-t75-03-02": {
    "prompt": "Kinetic prediction · Which option matches “halve A for k[A]”?"
  },
  "c04-t75-03-03": {
    "prompt": "Kinetic prediction · Which option matches “triple B for k[A][B] at fixed A”?"
  },
  "c04-t75-03-04": {
    "prompt": "Kinetic prediction · Which option matches “compress ideal A gas to half volume for k[A]³”?"
  },
  "c04-t75-03-05": {
    "prompt": "Kinetic prediction · Which entry is correctly matched?",
    "options": [
      "halve A for k[A] → larger k",
      "compress ideal A gas to half volume for k[A]³ → eightfold rate",
      "positive Ea and higher T at constant A factor → lower activation barrier",
      "alternative catalytic pathway → half rate"
    ],
    "solution": "halve A for k[A] → half rate. compress ideal A gas to half volume for k[A]³ → eightfold rate. positive Ea and higher T at constant A factor → larger k. alternative catalytic pathway → lower activation barrier. Use rate law powers for concentrations and the Arrhenius factor for temperature."
  },
  "c04-t75-03-06": {
    "prompt": "Kinetic prediction · One entry is incorrect. Which one needs correcting?",
    "options": [
      "positive Ea and higher T at constant A factor → eightfold rate",
      "double A at fixed k for k[A]² → fourfold rate",
      "triple B for k[A][B] at fixed A → triple rate",
      "alternative catalytic pathway → lower activation barrier"
    ],
    "solution": "double A at fixed k for k[A]² → fourfold rate. triple B for k[A][B] at fixed A → triple rate. alternative catalytic pathway → lower activation barrier. positive Ea and higher T at constant A factor → larger k. Use rate law powers for concentrations and the Arrhenius factor for temperature."
  },
  "c04-t75-03-07": {
    "prompt": "Kinetic prediction · Which sequence matches these entries in order? (1) positive Ea and higher T at constant A factor   (2) triple B for k[A][B] at fixed A   (3) alternative catalytic pathway",
    "solution": "positive Ea and higher T at constant A factor → larger k. triple B for k[A][B] at fixed A → triple rate. alternative catalytic pathway → lower activation barrier. Use rate law powers for concentrations and the Arrhenius factor for temperature."
  },
  "c04-t75-03-08": {
    "prompt": "Kinetic prediction · Exactly two reported matches are valid. Identify both. (1) positive Ea and higher T at constant A factor → fourfold rate   (2) triple B for k[A][B] at fixed A → eightfold rate   (3) halve A for k[A] → half rate   (4) alternative catalytic pathway → lower activation barrier",
    "solution": "positive Ea and higher T at constant A factor → larger k. triple B for k[A][B] at fixed A → triple rate. halve A for k[A] → half rate. alternative catalytic pathway → lower activation barrier. Use rate law powers for concentrations and the Arrhenius factor for temperature."
  },
  "c04-t75-03-09": {
    "prompt": "Kinetic prediction · Which sequence matches these entries in order? (1) alternative catalytic pathway   (2) double A at fixed k for k[A]²   (3) positive Ea and higher T at constant A factor   (4) compress ideal A gas to half volume for k[A]³",
    "solution": "alternative catalytic pathway → lower activation barrier. double A at fixed k for k[A]² → fourfold rate. positive Ea and higher T at constant A factor → larger k. compress ideal A gas to half volume for k[A]³ → eightfold rate. Use rate law powers for concentrations and the Arrhenius factor for temperature."
  },
  "c04-t75-03-10": {
    "prompt": "Kinetic prediction · How many of these six entries need correction? (1) halve A for k[A] → lower activation barrier   (2) alternative catalytic pathway → fourfold rate   (3) double A at fixed k for k[A]² → triple rate   (4) compress ideal A gas to half volume for k[A]³ → eightfold rate   (5) triple B for k[A][B] at fixed A → half rate   (6) positive Ea and higher T at constant A factor → larger k",
    "solution": "alternative catalytic pathway → lower activation barrier. double A at fixed k for k[A]² → fourfold rate. triple B for k[A][B] at fixed A → triple rate. halve A for k[A] → half rate. positive Ea and higher T at constant A factor → larger k. compress ideal A gas to half volume for k[A]³ → eightfold rate. Use rate law powers for concentrations and the Arrhenius factor for temperature. The incorrect entries concern alternative catalytic pathway, double A at fixed k for k[A]², triple B for k[A][B] at fixed A, halve A for k[A]."
  },
  "c04-t77-12-01": {
    "options": [
      "Cs",
      "N",
      "Mg",
      "Ne"
    ]
  },
  "c04-t77-12-03": {
    "options": [
      "Ne",
      "Al",
      "Cs",
      "F"
    ]
  },
  "c04-t77-12-04": {
    "prompt": "Larger value for the property · Which option matches “radius of Na⁺ or Ne in a simple isoelectronic comparison”?",
    "options": [
      "Ne",
      "Cs",
      "N",
      "Mg"
    ],
    "solution": "radius of Na⁺ or Ne in a simple isoelectronic comparison → Ne. Shell count and effective nuclear charge set the broad trends. Half-filled 2p³ stabilises nitrogen."
  },
  "c04-t77-12-05": {
    "options": [
      "first ionisation energy of N or O → Ne",
      "metallic character of Al or Si → N",
      "first ionisation energy of Na or Mg → Mg",
      "radius of Na⁺ or Ne in a simple isoelectronic comparison → Al"
    ],
    "solution": "first ionisation energy of Na or Mg → Mg. radius of Na⁺ or Ne in a simple isoelectronic comparison → Ne. metallic character of Al or Si → Al. first ionisation energy of N or O → N. Shell count and effective nuclear charge set the broad trends. Half-filled 2p³ stabilises nitrogen."
  },
  "c04-t77-12-08": {
    "prompt": "Larger value for the property · Exactly two reported matches are valid. Identify both. (1) first ionisation energy of N or O → Cs   (2) electronegativity of C or F → F   (3) metallic character of Al or Si → Ne   (4) first ionisation energy of Na or Mg → Mg"
  },
  "c04-t77-12-09": {
    "prompt": "Larger value for the property · Which sequence matches these entries in order? (1) first ionisation energy of N or O   (2) radius of Li or Cs   (3) radius of Na⁺ or Ne in a simple isoelectronic comparison   (4) metallic character of Al or Si",
    "options": [
      "Cs  /  N  /  Al  /  Ne",
      "N  /  Cs  /  Al  /  Ne",
      "N  /  Cs  /  Ne  /  Al",
      "Cs  /  N  /  Ne  /  Al"
    ],
    "solution": "first ionisation energy of N or O → N. radius of Li or Cs → Cs. radius of Na⁺ or Ne in a simple isoelectronic comparison → Ne. metallic character of Al or Si → Al. Shell count and effective nuclear charge set the broad trends. Half-filled 2p³ stabilises nitrogen."
  },
  "c04-t77-12-10": {
    "prompt": "Larger value for the property · How many of these six entries need correction? (1) metallic character of Al or Si → Al   (2) electronegativity of C or F → F   (3) first ionisation energy of Na or Mg → Ne   (4) radius of Na⁺ or Ne in a simple isoelectronic comparison → Cs   (5) first ionisation energy of N or O → N   (6) radius of Li or Cs → Mg",
    "solution": "radius of Li or Cs → Cs. first ionisation energy of Na or Mg → Mg. radius of Na⁺ or Ne in a simple isoelectronic comparison → Ne. first ionisation energy of N or O → N. metallic character of Al or Si → Al. electronegativity of C or F → F. Shell count and effective nuclear charge set the broad trends. Half-filled 2p³ stabilises nitrogen. The incorrect entries concern radius of Li or Cs, first ionisation energy of Na or Mg, radius of Na⁺ or Ne in a simple isoelectronic comparison."
  },
  "c04-t84-03-01": {
    "prompt": "Highest familiar state in the given compound · Which option matches “Sc in ScCl₃”?"
  },
  "c04-t84-03-02": {
    "prompt": "Highest familiar state in the given compound · Which option matches “Ti in TiO₂”?"
  },
  "c04-t84-03-03": {
    "prompt": "Highest familiar state in the given compound · Which option matches “V in V₂O₅”?"
  },
  "c04-t84-03-04": {
    "prompt": "Highest familiar state in the given compound · Which option matches “Cr in CrO₃”?"
  },
  "c04-t84-03-05": {
    "prompt": "Highest familiar state in the given compound · Which entry is correctly matched?"
  },
  "c04-t84-03-06": {
    "prompt": "Highest familiar state in the given compound · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t84-03-07": {
    "prompt": "Highest familiar state in the given compound · Which sequence matches these entries in order? (1) Mn in KMnO₄   (2) V in V₂O₅   (3) Zn in ZnO"
  },
  "c04-t84-03-08": {
    "prompt": "Highest familiar state in the given compound · Exactly two reported matches are valid. Identify both. (1) Mn in KMnO₄ → +7   (2) Zn in ZnO → +6   (3) V in V₂O₅ → +5   (4) Ti in TiO₂ → +3"
  },
  "c04-t84-03-09": {
    "prompt": "Highest familiar state in the given compound · Which sequence matches these entries in order? (1) Mn in KMnO₄   (2) Zn in ZnO   (3) Sc in ScCl₃   (4) Cr in CrO₃"
  },
  "c04-t84-03-10": {
    "prompt": "Highest familiar state in the given compound · How many of these six entries need correction? (1) Zn in ZnO → +6   (2) V in V₂O₅ → +5   (3) Mn in KMnO₄ → +2   (4) Ti in TiO₂ → +4   (5) Sc in ScCl₃ → +3   (6) Cr in CrO₃ → +7"
  },
  "c04-t82-03-01": {
    "prompt": "Coordination example · Which option matches “[Ag(NH₃)₂]⁺”?"
  },
  "c04-t82-03-02": {
    "prompt": "Coordination example · Which option matches “[Ni(CN)₄]²⁻”?"
  },
  "c04-t82-03-03": {
    "prompt": "Coordination example · Which option matches “[NiCl₄]²⁻”?"
  },
  "c04-t82-03-04": {
    "prompt": "Coordination example · Which option matches “[Co(NH₃)₆]³⁺”?"
  },
  "c04-t82-03-05": {
    "prompt": "Coordination example · Which entry is correctly matched?"
  },
  "c04-t82-03-06": {
    "prompt": "Coordination example · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t82-03-07": {
    "prompt": "Coordination example · Which sequence matches these entries in order? (1) [Fe(CO)₅]   (2) [NiCl₄]²⁻   (3) [Co(en)₃]³⁺ ligand count"
  },
  "c04-t82-03-08": {
    "prompt": "Coordination example · Exactly two reported matches are valid. Identify both. (1) [NiCl₄]²⁻ → tetrahedral   (2) [Ni(CN)₄]²⁻ → octahedral   (3) [Co(en)₃]³⁺ ligand count → 3   (4) [Fe(CO)₅] → linear"
  },
  "c04-t82-03-09": {
    "prompt": "Coordination example · Which sequence matches these entries in order? (1) [Co(en)₃]³⁺ ligand count   (2) [Fe(CO)₅]   (3) [Ag(NH₃)₂]⁺   (4) [Co(NH₃)₆]³⁺"
  },
  "c04-t82-03-10": {
    "prompt": "Coordination example · How many of these six entries need correction? (1) [Ni(CN)₄]²⁻ → 3   (2) [Co(NH₃)₆]³⁺ → octahedral   (3) [Ag(NH₃)₂]⁺ → linear   (4) [NiCl₄]²⁻ → square planar   (5) [Fe(CO)₅] → trigonal bipyramidal   (6) [Co(en)₃]³⁺ ligand count → tetrahedral"
  },
  "c04-t82-04-01": {
    "prompt": "Ligand description · Which option matches “NH₃”?"
  },
  "c04-t82-04-02": {
    "prompt": "Ligand description · Which option matches “Cl⁻”?"
  },
  "c04-t82-04-03": {
    "prompt": "Ligand description · Which option matches “en”?"
  },
  "c04-t82-04-04": {
    "prompt": "Ligand description · Which option matches “oxalate”?"
  },
  "c04-t82-04-05": {
    "prompt": "Ligand description · Which entry is correctly matched?"
  },
  "c04-t82-04-06": {
    "prompt": "Ligand description · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t82-04-07": {
    "prompt": "Ligand description · Which sequence matches these entries in order? (1) EDTA⁴⁻ at full denticity   (2) en   (3) NO₂⁻ in nitro and nitrito forms"
  },
  "c04-t82-04-08": {
    "prompt": "Ligand description · Exactly two reported matches are valid. Identify both. (1) EDTA⁴⁻ at full denticity → neutral monodentate   (2) NO₂⁻ in nitro and nitrito forms → ambidentate   (3) en → neutral bidentate   (4) Cl⁻ → dianionic bidentate"
  },
  "c04-t82-04-09": {
    "prompt": "Ligand description · Which sequence matches these entries in order? (1) EDTA⁴⁻ at full denticity   (2) oxalate   (3) NH₃   (4) NO₂⁻ in nitro and nitrito forms"
  },
  "c04-t86-07-01": {
    "solution": "CH₃CH(CH₃)CH₃ → 2-methylpropane. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-02": {
    "solution": "CH₃CH₂CH₂CH₃ → butane. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-03": {
    "solution": "C(CH₃)₄ → 2,2-dimethylpropane. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-04": {
    "solution": "CH₃CH=CHCH₃ → but-2-ene. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-05": {
    "solution": "CH₃CH₂CH₂CH₃ → butane. CH₃CH=CHCH₃ → but-2-ene. three-membered (CH₂)₃ ring → cyclopropane. CH₃C≡CH → propyne. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-06": {
    "solution": "CH₃CH(CH₃)CH₃ → 2-methylpropane. C(CH₃)₄ → 2,2-dimethylpropane. CH₃C≡CH → propyne. three-membered (CH₂)₃ ring → cyclopropane. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-07": {
    "solution": "three-membered (CH₂)₃ ring → cyclopropane. C(CH₃)₄ → 2,2-dimethylpropane. CH₃C≡CH → propyne. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-08": {
    "solution": "three-membered (CH₂)₃ ring → cyclopropane. C(CH₃)₄ → 2,2-dimethylpropane. CH₃CH₂CH₂CH₃ → butane. CH₃C≡CH → propyne. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-09": {
    "solution": "CH₃CH(CH₃)CH₃ → 2-methylpropane. CH₃CH=CHCH₃ → but-2-ene. three-membered (CH₂)₃ ring → cyclopropane. CH₃C≡CH → propyne. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo."
  },
  "c04-t86-07-10": {
    "solution": "CH₃CH(CH₃)CH₃ → 2-methylpropane. CH₃CH=CHCH₃ → but-2-ene. CH₃CH₂CH₂CH₃ → butane. three-membered (CH₂)₃ ring → cyclopropane. CH₃C≡CH → propyne. C(CH₃)₄ → 2,2-dimethylpropane. Use the longest appropriate chain, minimise multiple-bond locants and indicate rings by cyclo. The incorrect entries concern CH₃CH(CH₃)CH₃, CH₃CH=CHCH₃, CH₃CH₂CH₂CH₃."
  },
  "c04-t87-12-01": {
    "options": [
      "elimination",
      "addition",
      "oxidative dehydrogenation",
      "chain polymerisation"
    ],
    "solution": "ethene to ethane → addition. Compare carbon framework, bond multiplicity and substituents between starting material and product."
  },
  "c04-t87-12-02": {
    "options": [
      "oxidative dehydrogenation",
      "chain polymerisation",
      "addition",
      "substitution"
    ]
  },
  "c04-t87-12-03": {
    "options": [
      "elimination",
      "skeletal rearrangement",
      "substitution",
      "oxidative dehydrogenation"
    ]
  },
  "c04-t87-12-04": {
    "options": [
      "elimination",
      "addition",
      "skeletal rearrangement",
      "substitution"
    ]
  },
  "c04-t87-12-05": {
    "options": [
      "ethene to polyethylene → substitution",
      "ethanol to ethanal → chain polymerisation",
      "unbranched butane to isobutane → skeletal rearrangement",
      "bromoethane to ethanol with hydroxide → oxidative dehydrogenation"
    ],
    "solution": "bromoethane to ethanol with hydroxide → substitution. unbranched butane to isobutane → skeletal rearrangement. ethanol to ethanal → oxidative dehydrogenation. ethene to polyethylene → chain polymerisation. Compare carbon framework, bond multiplicity and substituents between starting material and product."
  },
  "c04-t87-12-06": {
    "options": [
      "ethene to ethane → substitution",
      "ethanol to ethanal → oxidative dehydrogenation",
      "ethanol to ethene → elimination",
      "ethene to polyethylene → chain polymerisation"
    ],
    "solution": "ethene to ethane → addition. ethanol to ethene → elimination. ethene to polyethylene → chain polymerisation. ethanol to ethanal → oxidative dehydrogenation. Compare carbon framework, bond multiplicity and substituents between starting material and product."
  },
  "c04-t87-12-07": {
    "prompt": "Net reaction class · Which sequence matches these entries in order? (1) ethanol to ethanal   (2) ethanol to ethene   (3) ethene to polyethylene",
    "options": [
      "elimination  /  chain polymerisation  /  oxidative dehydrogenation",
      "oxidative dehydrogenation  /  chain polymerisation  /  elimination",
      "elimination  /  oxidative dehydrogenation  /  chain polymerisation",
      "oxidative dehydrogenation  /  elimination  /  chain polymerisation"
    ],
    "solution": "ethanol to ethanal → oxidative dehydrogenation. ethanol to ethene → elimination. ethene to polyethylene → chain polymerisation. Compare carbon framework, bond multiplicity and substituents between starting material and product."
  },
  "c04-t87-12-08": {
    "prompt": "Net reaction class · Exactly two reported matches are valid. Identify both. (1) ethanol to ethene → skeletal rearrangement   (2) ethene to polyethylene → chain polymerisation   (3) ethanol to ethanal → oxidative dehydrogenation   (4) bromoethane to ethanol with hydroxide → addition",
    "solution": "ethanol to ethene → elimination. ethene to polyethylene → chain polymerisation. ethanol to ethanal → oxidative dehydrogenation. bromoethane to ethanol with hydroxide → substitution. Compare carbon framework, bond multiplicity and substituents between starting material and product."
  },
  "c04-t87-12-09": {
    "prompt": "Net reaction class · Which sequence matches these entries in order? (1) ethene to polyethylene   (2) ethanol to ethanal   (3) unbranched butane to isobutane   (4) ethene to ethane",
    "options": [
      "chain polymerisation  /  oxidative dehydrogenation  /  addition  /  skeletal rearrangement",
      "chain polymerisation  /  oxidative dehydrogenation  /  skeletal rearrangement  /  addition",
      "oxidative dehydrogenation  /  chain polymerisation  /  addition  /  skeletal rearrangement",
      "oxidative dehydrogenation  /  chain polymerisation  /  skeletal rearrangement  /  addition"
    ],
    "solution": "ethene to polyethylene → chain polymerisation. ethanol to ethanal → oxidative dehydrogenation. unbranched butane to isobutane → skeletal rearrangement. ethene to ethane → addition. Compare carbon framework, bond multiplicity and substituents between starting material and product."
  },
  "c04-t87-12-10": {
    "prompt": "Net reaction class · How many of these six entries need correction? (1) ethene to ethane → addition   (2) ethanol to ethene → elimination   (3) ethene to polyethylene → chain polymerisation   (4) unbranched butane to isobutane → oxidative dehydrogenation   (5) bromoethane to ethanol with hydroxide → substitution   (6) ethanol to ethanal → skeletal rearrangement",
    "solution": "ethanol to ethanal → oxidative dehydrogenation. unbranched butane to isobutane → skeletal rearrangement. ethene to polyethylene → chain polymerisation. bromoethane to ethanol with hydroxide → substitution. ethanol to ethene → elimination. ethene to ethane → addition. Compare carbon framework, bond multiplicity and substituents between starting material and product. The incorrect entries concern ethanol to ethanal, unbranched butane to isobutane."
  },
  "c04-t90-01-01": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which option matches “but-2-ene”?"
  },
  "c04-t90-01-02": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which option matches “propene”?"
  },
  "c04-t90-01-03": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which option matches “hexa-2,4-diene ignoring conformers”?"
  },
  "c04-t90-01-04": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which option matches “hepta-2,4-diene”?"
  },
  "c04-t90-01-05": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which entry is correctly matched?"
  },
  "c04-t90-01-06": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t90-01-07": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which sequence matches these entries in order? (1) terminal CH₂= carbon   (2) hexa-2,4-diene ignoring conformers   (3) requirement at each alkene carbon"
  },
  "c04-t90-01-08": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Exactly two reported matches are valid. Identify both. (1) hexa-2,4-diene ignoring conformers → 3   (2) terminal CH₂= carbon → 2   (3) requirement at each alkene carbon → 4   (4) propene → 1"
  },
  "c04-t90-01-09": {
    "prompt": "Number of distinct geometrical forms for the stated skeleton, count one if no pair · Which sequence matches these entries in order? (1) terminal CH₂= carbon   (2) but-2-ene   (3) requirement at each alkene carbon   (4) hepta-2,4-diene"
  },
  "c04-t92-12-02": {
    "prompt": "Aromatic substitution step · Which option matches “attacking species”?",
    "solution": "attacking species → electrophile. Formation of the arenium ion interrupts aromaticity. Removing the proton regenerates a conjugated ring."
  },
  "c04-t92-12-05": {
    "options": [
      "acylation electrophile → electrophile",
      "nitration electrophile → NO₂⁺",
      "aromaticity-restoring step → acylium ion",
      "attacking species → proton loss"
    ],
    "solution": "attacking species → electrophile. aromaticity-restoring step → proton loss. nitration electrophile → NO₂⁺. acylation electrophile → acylium ion. Formation of the arenium ion interrupts aromaticity. Removing the proton regenerates a conjugated ring."
  },
  "c04-t92-12-08": {
    "prompt": "Aromatic substitution step · Exactly two reported matches are valid. Identify both. (1) acylation electrophile → proton loss   (2) attacking species → electrophile   (3) nitration electrophile → NO₂⁺   (4) temporary nonaromatic cation → π donor",
    "solution": "acylation electrophile → acylium ion. attacking species → electrophile. nitration electrophile → NO₂⁺. temporary nonaromatic cation → σ complex. Formation of the arenium ion interrupts aromaticity. Removing the proton regenerates a conjugated ring."
  },
  "c04-t92-12-10": {
    "prompt": "Aromatic substitution step · How many of these six entries need correction? (1) initial arene role → proton loss   (2) acylation electrophile → NO₂⁺   (3) nitration electrophile → electrophile   (4) aromaticity-restoring step → acylium ion   (5) attacking species → σ complex   (6) temporary nonaromatic cation → π donor",
    "solution": "initial arene role → π donor. aromaticity-restoring step → proton loss. acylation electrophile → acylium ion. nitration electrophile → NO₂⁺. attacking species → electrophile. temporary nonaromatic cation → σ complex. Formation of the arenium ion interrupts aromaticity. Removing the proton regenerates a conjugated ring. The incorrect entries concern initial arene role, aromaticity-restoring step, acylation electrophile, nitration electrophile, attacking species, temporary nonaromatic cation."
  },
  "c04-t95-07-01": {
    "prompt": "Aryl versus benzylic chemistry · Which option matches “C₆H₅Cl”?",
    "solution": "C₆H₅Cl → chlorobenzene. Direct ring attachment differs from a halogen on a saturated side chain."
  },
  "c04-t95-07-02": {
    "prompt": "Aryl versus benzylic chemistry · Which option matches “C₆H₅CH₂Cl”?",
    "solution": "C₆H₅CH₂Cl → benzyl chloride. Direct ring attachment differs from a halogen on a saturated side chain."
  },
  "c04-t95-07-05": {
    "options": [
      "C₆H₅CH₂Cl → charge delocalisation into ring",
      "aryl C bonded to Br hybridisation → sp²",
      "ortho nitro effect on nucleophilic aryl substitution → benzyl chloride",
      "benzylic cation stabilisation → stabilises anionic intermediate"
    ],
    "solution": "C₆H₅CH₂Cl → benzyl chloride. benzylic cation stabilisation → charge delocalisation into ring. aryl C bonded to Br hybridisation → sp². ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate. Direct ring attachment differs from a halogen on a saturated side chain."
  },
  "c04-t95-07-06": {
    "options": [
      "ortho nitro effect on nucleophilic aryl substitution → benzyl chloride",
      "aryl C–Cl resonance effect → partial double-bond character",
      "aryl C bonded to Br hybridisation → sp²",
      "C₆H₅Cl → chlorobenzene"
    ],
    "solution": "C₆H₅Cl → chlorobenzene. aryl C–Cl resonance effect → partial double-bond character. ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate. aryl C bonded to Br hybridisation → sp². Direct ring attachment differs from a halogen on a saturated side chain."
  },
  "c04-t95-07-08": {
    "prompt": "Aryl versus benzylic chemistry · Exactly two reported matches are valid. Identify both. (1) aryl C bonded to Br hybridisation → charge delocalisation into ring   (2) ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate   (3) aryl C–Cl resonance effect → partial double-bond character   (4) C₆H₅CH₂Cl → chlorobenzene",
    "solution": "aryl C bonded to Br hybridisation → sp². ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate. aryl C–Cl resonance effect → partial double-bond character. C₆H₅CH₂Cl → benzyl chloride. Direct ring attachment differs from a halogen on a saturated side chain."
  },
  "c04-t95-07-09": {
    "prompt": "Aryl versus benzylic chemistry · Which sequence matches these entries in order? (1) benzylic cation stabilisation   (2) aryl C bonded to Br hybridisation   (3) C₆H₅Cl   (4) ortho nitro effect on nucleophilic aryl substitution",
    "solution": "benzylic cation stabilisation → charge delocalisation into ring. aryl C bonded to Br hybridisation → sp². C₆H₅Cl → chlorobenzene. ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate. Direct ring attachment differs from a halogen on a saturated side chain."
  },
  "c04-t95-07-10": {
    "prompt": "Aryl versus benzylic chemistry · How many of these six entries need correction? (1) aryl C–Cl resonance effect → benzyl chloride   (2) C₆H₅CH₂Cl → partial double-bond character   (3) ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate   (4) benzylic cation stabilisation → charge delocalisation into ring   (5) C₆H₅Cl → chlorobenzene   (6) aryl C bonded to Br hybridisation → sp²",
    "solution": "C₆H₅CH₂Cl → benzyl chloride. aryl C–Cl resonance effect → partial double-bond character. aryl C bonded to Br hybridisation → sp². benzylic cation stabilisation → charge delocalisation into ring. C₆H₅Cl → chlorobenzene. ortho nitro effect on nucleophilic aryl substitution → stabilises anionic intermediate. Direct ring attachment differs from a halogen on a saturated side chain. The incorrect entries concern C₆H₅CH₂Cl, aryl C–Cl resonance effect."
  },
  "c04-t98-01-01": {
    "prompt": "Amine feature · Which option matches “basic site”?",
    "options": [
      "N lone pair",
      "proton acceptance",
      "trigonal pyramidal",
      "0"
    ],
    "solution": "basic site → N lone pair. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-02": {
    "prompt": "Amine feature · Which option matches “alkylammonium formation”?",
    "options": [
      "proton acceptance",
      "trigonal pyramidal",
      "2",
      "weaker basicity than cyclohexylamine"
    ],
    "solution": "alkylammonium formation → proton acceptance. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-03": {
    "prompt": "Amine feature · Which option matches “aniline lone-pair delocalisation”?",
    "options": [
      "0",
      "2",
      "weaker basicity than cyclohexylamine",
      "N lone pair"
    ],
    "solution": "aniline lone-pair delocalisation → weaker basicity than cyclohexylamine. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-04": {
    "prompt": "Amine feature · Which option matches “tertiary amine N–H count”?",
    "options": [
      "trigonal pyramidal",
      "weaker basicity than cyclohexylamine",
      "N lone pair",
      "0"
    ],
    "solution": "tertiary amine N–H count → 0. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-05": {
    "prompt": "Amine feature · Which entry is correctly matched?",
    "options": [
      "primary amine N–H count → proton acceptance",
      "alkylammonium formation → 0",
      "tertiary amine N–H count → 2",
      "typical simple amine geometry at N → trigonal pyramidal"
    ],
    "solution": "alkylammonium formation → proton acceptance. tertiary amine N–H count → 0. primary amine N–H count → 2. typical simple amine geometry at N → trigonal pyramidal. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-06": {
    "prompt": "Amine feature · One entry is incorrect. Which one needs correcting?",
    "options": [
      "typical simple amine geometry at N → trigonal pyramidal",
      "basic site → N lone pair",
      "aniline lone-pair delocalisation → weaker basicity than cyclohexylamine",
      "primary amine N–H count → 0"
    ],
    "solution": "basic site → N lone pair. aniline lone-pair delocalisation → weaker basicity than cyclohexylamine. typical simple amine geometry at N → trigonal pyramidal. primary amine N–H count → 2. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-07": {
    "prompt": "Amine feature · Which sequence matches these entries in order? (1) primary amine N–H count   (2) aniline lone-pair delocalisation   (3) typical simple amine geometry at N",
    "options": [
      "2  /  trigonal pyramidal  /  weaker basicity than cyclohexylamine",
      "weaker basicity than cyclohexylamine  /  2  /  trigonal pyramidal",
      "weaker basicity than cyclohexylamine  /  trigonal pyramidal  /  2",
      "2  /  weaker basicity than cyclohexylamine  /  trigonal pyramidal"
    ],
    "solution": "primary amine N–H count → 2. aniline lone-pair delocalisation → weaker basicity than cyclohexylamine. typical simple amine geometry at N → trigonal pyramidal. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-08": {
    "prompt": "Amine feature · Exactly two reported matches are valid. Identify both. (1) primary amine N–H count → 2   (2) aniline lone-pair delocalisation → 0   (3) alkylammonium formation → proton acceptance   (4) typical simple amine geometry at N → N lone pair",
    "solution": "primary amine N–H count → 2. aniline lone-pair delocalisation → weaker basicity than cyclohexylamine. alkylammonium formation → proton acceptance. typical simple amine geometry at N → trigonal pyramidal. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-09": {
    "prompt": "Amine feature · Which sequence matches these entries in order? (1) tertiary amine N–H count   (2) basic site   (3) primary amine N–H count   (4) typical simple amine geometry at N",
    "options": [
      "0  /  N lone pair  /  2  /  trigonal pyramidal",
      "N lone pair  /  0  /  2  /  trigonal pyramidal",
      "0  /  N lone pair  /  trigonal pyramidal  /  2",
      "N lone pair  /  0  /  trigonal pyramidal  /  2"
    ],
    "solution": "tertiary amine N–H count → 0. basic site → N lone pair. primary amine N–H count → 2. typical simple amine geometry at N → trigonal pyramidal. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability."
  },
  "c04-t98-01-10": {
    "prompt": "Amine feature · How many of these six entries need correction? (1) basic site → 2   (2) aniline lone-pair delocalisation → trigonal pyramidal   (3) typical simple amine geometry at N → N lone pair   (4) primary amine N–H count → 0   (5) alkylammonium formation → weaker basicity than cyclohexylamine   (6) tertiary amine N–H count → proton acceptance",
    "solution": "tertiary amine N–H count → 0. alkylammonium formation → proton acceptance. aniline lone-pair delocalisation → weaker basicity than cyclohexylamine. typical simple amine geometry at N → trigonal pyramidal. basic site → N lone pair. primary amine N–H count → 2. Nitrogen bears three bonds and a lone pair. Delocalisation reduces lone-pair availability. The incorrect entries concern tertiary amine N–H count, alkylammonium formation, aniline lone-pair delocalisation, typical simple amine geometry at N, basic site, primary amine N–H count."
  },
  "c04-t69-08-01": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). For x = 3.5 and y = 3, what is z?"
  },
  "c04-t69-08-02": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). When y = 2 and z ≈ 12.1301, which value of x fits?"
  },
  "c04-t69-08-03": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). When x = 3 and z ≈ 15.79, which value of y fits?"
  },
  "c04-t69-08-04": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). At x = 2 the second input changes from 1 to 2.5. What is the signed change in z (final minus initial)?"
  },
  "c04-t69-08-05": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-t69-08-06": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). Two independent samples have (x, y) = (1.5, 3.5) and (3, 1.5). What is the arithmetic mean of their z values?"
  },
  "c04-t69-08-07": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). The reported x is 3.125, which is 25% too high. The true y is 3. Find z after correcting x."
  },
  "c04-t69-08-08": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). A has y = 2.5 and z ≈ 9.9226. B has x = 3.5 and z ≈ 11.8801. Predict z using x from A and y from B."
  },
  "c04-t69-08-09": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). The allowed x values are 1.5 and 3. The allowed y values are 1.5 and 3.5. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-t69-08-10": {
    "prompt": "For one mole of a van der Waals gas at a fixed temperature take RT = 25 L bar/mol and b = 0.04 L/mol. Use x = a (L² bar/mol²), y = molar volume (L/mol) and z = pressure (bar). The sum of z across two independent records is 24.7915. One record uses (3, 3). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-t72-02-01": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). For x = 0.7 and y = 1.4, what is z?",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.7, y = 1.4 gives z ≈ 1.372."
  },
  "c04-t72-02-02": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). When y = 0.8 and z ≈ 0.144, which value of x fits?",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. Test each possible x. x = 0.2, y = 0.8 gives z ≈ 0.064. x = 0.3, y = 0.8 gives z ≈ 0.144. x = 0.5, y = 0.8 gives z ≈ 0.4. x = 0.7, y = 0.8 gives z ≈ 0.784."
  },
  "c04-t72-02-03": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). When x = 0.6 and z ≈ 0.72, which value of y fits?",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. Test each possible y. x = 0.6, y = 0.4 gives z ≈ 0.288. x = 0.6, y = 0.6 gives z ≈ 0.432. x = 0.6, y = 1 gives z ≈ 0.72. x = 0.6, y = 1.4 gives z ≈ 1.008."
  },
  "c04-t72-02-04": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). At x = 0.4 the second input changes from 0.4 to 1. What is the signed change in z (final minus initial)?",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.4, y = 0.4 gives z ≈ 0.128. x = 0.4, y = 1 gives z ≈ 0.32. Subtract in that order to get 0.192."
  },
  "c04-t72-02-05": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). Which (x, y) → z record is inconsistent? Allow for rounding.",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.2, y = 0.8 gives z ≈ 0.064. x = 0.3, y = 1.2 gives z ≈ 0.216. x = 0.5, y = 0.4 gives z ≈ 0.2. x = 0.7, y = 1 gives z ≈ 0.98. Correct the value at (0.3, 1.2)."
  },
  "c04-t72-02-06": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). Two independent samples have (x, y) = (0.3, 1.4) and (0.6, 0.6). What is the arithmetic mean of their z values?",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.3, y = 1.4 gives z ≈ 0.252. x = 0.6, y = 0.6 gives z ≈ 0.432. Add and halve to get 0.342."
  },
  "c04-t72-02-07": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). The reported x is 0.625, which is 25% too high. The true y is 1.2. Find z after correcting x.",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. Divide the reported x by 1.25. x = 0.5, y = 1.2 gives z ≈ 0.6."
  },
  "c04-t72-02-08": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). A has y = 1 and z ≈ 0.18. B has x = 0.7 and z ≈ 0.784. Predict z using x from A and y from B.",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.3, y = 1 gives z ≈ 0.18. x = 0.7, y = 0.8 gives z ≈ 0.784. Recombine the missing inputs. x = 0.3, y = 0.8 gives z ≈ 0.144."
  },
  "c04-t72-02-09": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). The allowed x values are 0.3 and 0.6. The allowed y values are 0.6 and 1.4. Find the range (maximum minus minimum) of z over all four combinations.",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.3, y = 0.6 gives z ≈ 0.108. x = 0.3, y = 1.4 gives z ≈ 0.252. x = 0.6, y = 0.6 gives z ≈ 0.432. x = 0.6, y = 1.4 gives z ≈ 1.008. Subtract 0.108 from 1.008 to obtain 0.9."
  },
  "c04-t72-02-10": {
    "prompt": "In an elementary ideal step 2A + B → products, k = 2 L²/mol²/s. Use x = [A] (mol/L), y = [B] (mol/L) and z = reaction rate (mol/L/s). The sum of z across two independent records is 1.312. One record uses (0.6, 1.2). Which (x, y) pair belongs to the other record? Allow for rounding.",
    "solution": "An elementary mass-action rate is k[A]²[B]. The squared term is for A. x = 0.6, y = 1.2 gives z ≈ 0.864. Subtract this from the sum to obtain 0.448. x = 0.2, y = 0.6 gives z ≈ 0.048. x = 0.4, y = 1.4 gives z ≈ 0.448. x = 0.5, y = 0.8 gives z ≈ 0.4. x = 0.7, y = 0.4 gives z ≈ 0.392."
  },
  "c04-t87-09-01": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which option matches “HCl”?"
  },
  "c04-t87-09-02": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which option matches “acetic acid”?"
  },
  "c04-t87-09-03": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which option matches “phenol”?"
  },
  "c04-t87-09-04": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which option matches “ethanol”?"
  },
  "c04-t87-09-05": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which entry is correctly matched?"
  },
  "c04-t87-09-06": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · One entry is incorrect. Which one needs correcting?"
  },
  "c04-t87-09-07": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which sequence matches these entries in order? (1) ethyne   (2) phenol   (3) ethane"
  },
  "c04-t87-09-08": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Exactly two reported matches are valid. Identify both. (1) phenol → 3rd   (2) ethane → 1st   (3) acetic acid → 2nd   (4) ethyne → 4th"
  },
  "c04-t87-09-09": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · Which sequence matches these entries in order? (1) ethanol   (2) ethyne   (3) ethane   (4) HCl"
  },
  "c04-t87-09-10": {
    "prompt": "Decreasing acidity rank in water using familiar approximate pKa values · How many of these six entries need correction? (1) ethane → 1st   (2) phenol → 2nd   (3) HCl → 5th   (4) ethyne → 3rd   (5) ethanol → 4th   (6) acetic acid → 6th"
  },
  "c04-n-structure-01-01": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). For x = 240 and y = 0.7, what is z?"
  },
  "c04-n-structure-01-02": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). When y = 1.4 and z ≈ 3.02857, which value of x fits?"
  },
  "c04-n-structure-01-03": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). When x = 240 and z ≈ 2.71667, which value of y fits?"
  },
  "c04-n-structure-01-04": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). At x = 160 the second input changes from 0.7 to 1.75. What is the signed change in z (final minus initial)?"
  },
  "c04-n-structure-01-05": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-n-structure-01-06": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). Two independent samples have (x, y) = (120, 2.45) and (240, 1.05). What is the arithmetic mean of their z values?"
  },
  "c04-n-structure-01-07": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). The reported x is 250, which is 25% too high. The true y is 2.1. Find z after correcting x."
  },
  "c04-n-structure-01-08": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). A has y = 1.75 and z ≈ 8.58333. B has x = 280 and z ≈ 3.02857. Predict z using x from A and y from B."
  },
  "c04-n-structure-01-09": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). The allowed x values are 120 and 240. The allowed y values are 1.05 and 2.45. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-n-structure-01-10": {
    "prompt": "Light falls on an ideal photoelectric surface. Use hc = 1240 eV nm. Use x = wavelength (nm), y = work function (eV) and z = maximum kinetic energy (eV). The sum of z across two independent records is 8.36667. One record uses (240, 2.1). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-n-structure-06-01": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). For x = 6 and y = 5, what is z?"
  },
  "c04-n-structure-06-02": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). When y = 4 and z ≈ 4.39583, which value of x fits?"
  },
  "c04-n-structure-06-03": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). When x = 6 and z ≈ 1.75833, which value of y fits?"
  },
  "c04-n-structure-06-04": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). At x = 4 the second input changes from 2 to 5. What is the signed change in z (final minus initial)?"
  },
  "c04-n-structure-06-05": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-n-structure-06-06": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). Two independent samples have (x, y) = (3, 7) and (6, 3). What is the arithmetic mean of their z values?"
  },
  "c04-n-structure-06-07": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). The reported x is 6.25, which is 25% too high. The true y is 6. Find z after correcting x."
  },
  "c04-n-structure-06-08": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). A has y = 5 and z ≈ 3.51667. B has x = 7 and z ≈ 1.88393. Predict z using x from A and y from B."
  },
  "c04-n-structure-06-09": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). The allowed x values are 3 and 6. The allowed y values are 3 and 7. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-n-structure-06-10": {
    "prompt": "A minimum-uncertainty wave packet satisfies Δx Δp = ℏ/2. Use ℏ = 1.055 × 10⁻³⁴ J s. Use x = mass in 10⁻²⁷ kg, y = position spread (nm) and z = minimum speed-component spread (m/s). The sum of z across two independent records is 10.2569. One record uses (6, 6). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-n-structure-09-04": {
    "prompt": "Hydrogen radial behaviour (a₀ is the Bohr radius) · Which option matches “1s most probable radius”?",
    "solution": "1s most probable radius → a₀. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r²."
  },
  "c04-n-structure-09-05": {
    "options": [
      "2s wave across its radial node → 1",
      "1s local density maximum → at the nucleus",
      "1s most probable radius → changes sign",
      "2s radial nodes → a₀"
    ],
    "solution": "2s radial nodes → 1. 1s most probable radius → a₀. 1s local density maximum → at the nucleus. 2s wave across its radial node → changes sign. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r²."
  },
  "c04-n-structure-09-06": {
    "options": [
      "1s radial nodes → 0",
      "2s finite radial node position → 2a₀",
      "1s local density maximum → a₀",
      "2s wave across its radial node → changes sign"
    ],
    "solution": "1s radial nodes → 0. 2s finite radial node position → 2a₀. 2s wave across its radial node → changes sign. 1s local density maximum → at the nucleus. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r²."
  },
  "c04-n-structure-09-07": {
    "prompt": "Hydrogen radial behaviour (a₀ is the Bohr radius) · Which sequence matches these entries in order? (1) 1s local density maximum   (2) 2s finite radial node position   (3) 2s wave across its radial node",
    "solution": "1s local density maximum → at the nucleus. 2s finite radial node position → 2a₀. 2s wave across its radial node → changes sign. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r²."
  },
  "c04-n-structure-09-08": {
    "prompt": "Hydrogen radial behaviour (a₀ is the Bohr radius) · Exactly two reported matches are valid. Identify both. (1) 2s wave across its radial node → 0   (2) 1s local density maximum → a₀   (3) 2s radial nodes → 1   (4) 2s finite radial node position → 2a₀",
    "solution": "2s wave across its radial node → changes sign. 1s local density maximum → at the nucleus. 2s radial nodes → 1. 2s finite radial node position → 2a₀. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r²."
  },
  "c04-n-structure-09-09": {
    "prompt": "Hydrogen radial behaviour (a₀ is the Bohr radius) · Which sequence matches these entries in order? (1) 1s most probable radius   (2) 2s wave across its radial node   (3) 1s local density maximum   (4) 1s radial nodes",
    "solution": "1s most probable radius → a₀. 2s wave across its radial node → changes sign. 1s local density maximum → at the nucleus. 1s radial nodes → 0. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r²."
  },
  "c04-n-structure-09-10": {
    "prompt": "Hydrogen radial behaviour (a₀ is the Bohr radius) · How many of these six entries need correction? (1) 2s wave across its radial node → 2a₀   (2) 2s finite radial node position → at the nucleus   (3) 1s local density maximum → changes sign   (4) 2s radial nodes → 1   (5) 1s radial nodes → 0   (6) 1s most probable radius → a₀",
    "solution": "1s local density maximum → at the nucleus. 2s wave across its radial node → changes sign. 2s finite radial node position → 2a₀. 2s radial nodes → 1. 1s radial nodes → 0. 1s most probable radius → a₀. 1s decays exponentially. The 2s radial factor contains (2 − r/a₀). Radial probability also includes r². The incorrect entries concern 1s local density maximum, 2s wave across its radial node, 2s finite radial node position."
  },
  "c04-n-eq-07-01": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which option matches “heat at constant pressure”?",
    "solution": "heat at constant pressure → K increases. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating."
  },
  "c04-n-eq-07-02": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which option matches “cool at constant pressure”?",
    "solution": "cool at constant pressure → K decreases. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating."
  },
  "c04-n-eq-07-03": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which option matches “halve volume at fixed T”?"
  },
  "c04-n-eq-07-04": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which option matches “double volume at fixed T”?"
  },
  "c04-n-eq-07-05": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which entry is correctly matched?",
    "options": [
      "double volume at fixed T → Qp halves",
      "cool at constant pressure → both rates accelerated",
      "add catalyst → Qp becomes one third",
      "triple only A pressure isothermally → K decreases"
    ],
    "solution": "cool at constant pressure → K decreases. double volume at fixed T → Qp halves. add catalyst → both rates accelerated. triple only A pressure isothermally → Qp becomes one third. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating."
  },
  "c04-n-eq-07-06": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · One entry is incorrect. Which one needs correcting?",
    "options": [
      "add catalyst → both rates accelerated",
      "triple only A pressure isothermally → Qp becomes one third",
      "halve volume at fixed T → Qp doubles",
      "heat at constant pressure → K decreases"
    ],
    "solution": "heat at constant pressure → K increases. halve volume at fixed T → Qp doubles. triple only A pressure isothermally → Qp becomes one third. add catalyst → both rates accelerated. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating."
  },
  "c04-n-eq-07-07": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which sequence matches these entries in order? (1) add catalyst   (2) halve volume at fixed T   (3) triple only A pressure isothermally"
  },
  "c04-n-eq-07-08": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Exactly two reported matches are valid. Identify both. (1) halve volume at fixed T → Qp doubles   (2) add catalyst → both rates accelerated   (3) cool at constant pressure → Qp halves   (4) triple only A pressure isothermally → K increases",
    "solution": "halve volume at fixed T → Qp doubles. add catalyst → both rates accelerated. cool at constant pressure → K decreases. triple only A pressure isothermally → Qp becomes one third. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating."
  },
  "c04-n-eq-07-09": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · Which sequence matches these entries in order? (1) heat at constant pressure   (2) double volume at fixed T   (3) triple only A pressure isothermally   (4) add catalyst",
    "solution": "heat at constant pressure → K increases. double volume at fixed T → Qp halves. triple only A pressure isothermally → Qp becomes one third. add catalyst → both rates accelerated. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating."
  },
  "c04-n-eq-07-10": {
    "prompt": "A(g) ⇌ 2B(g), endothermic forward, initially at equilibrium · How many of these six entries need correction? (1) cool at constant pressure → K increases   (2) triple only A pressure isothermally → both rates accelerated   (3) double volume at fixed T → Qp doubles   (4) halve volume at fixed T → Qp becomes one third   (5) heat at constant pressure → Qp halves   (6) add catalyst → K decreases",
    "solution": "triple only A pressure isothermally → Qp becomes one third. add catalyst → both rates accelerated. cool at constant pressure → K decreases. heat at constant pressure → K increases. double volume at fixed T → Qp halves. halve volume at fixed T → Qp doubles. Qp is proportional to pB²/pA. The endothermic direction is favoured on heating. The incorrect entries concern triple only A pressure isothermally, add catalyst, cool at constant pressure, heat at constant pressure, double volume at fixed T, halve volume at fixed T."
  },
  "c04-n-ions-04-01": {
    "prompt": "Equilibrium constant at fixed T · Which option matches “HA ⇌ H⁺ + A⁻”?",
    "solution": "HA ⇌ H⁺ + A⁻ → Ka. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw."
  },
  "c04-n-ions-04-02": {
    "prompt": "Equilibrium constant at fixed T · Which option matches “A⁻ + H₂O ⇌ HA + OH⁻”?",
    "solution": "A⁻ + H₂O ⇌ HA + OH⁻ → Kw/Ka. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw."
  },
  "c04-n-ions-04-03": {
    "prompt": "Equilibrium constant at fixed T · Which option matches “H₂A total dissociation”?"
  },
  "c04-n-ions-04-04": {
    "prompt": "Equilibrium constant at fixed T · Which option matches “HA⁻ losing its proton”?"
  },
  "c04-n-ions-04-05": {
    "prompt": "Equilibrium constant at fixed T · Which entry is correctly matched?",
    "options": [
      "A²⁻ accepting one proton from water → Kw/Ka₂",
      "HA⁻ accepting a proton from water → Kw/Ka",
      "A⁻ + H₂O ⇌ HA + OH⁻ → Ka₂",
      "HA⁻ losing its proton → Kw/Ka₁"
    ],
    "solution": "A⁻ + H₂O ⇌ HA + OH⁻ → Kw/Ka. HA⁻ losing its proton → Ka₂. A²⁻ accepting one proton from water → Kw/Ka₂. HA⁻ accepting a proton from water → Kw/Ka₁. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw."
  },
  "c04-n-ions-04-06": {
    "prompt": "Equilibrium constant at fixed T · One entry is incorrect. Which one needs correcting?",
    "options": [
      "H₂A total dissociation → Ka₂",
      "HA ⇌ H⁺ + A⁻ → Ka",
      "HA⁻ accepting a proton from water → Kw/Ka₁",
      "A²⁻ accepting one proton from water → Kw/Ka₂"
    ],
    "solution": "HA ⇌ H⁺ + A⁻ → Ka. H₂A total dissociation → Ka₁Ka₂. HA⁻ accepting a proton from water → Kw/Ka₁. A²⁻ accepting one proton from water → Kw/Ka₂. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw."
  },
  "c04-n-ions-04-07": {
    "prompt": "Equilibrium constant at fixed T · Which sequence matches these entries in order? (1) A²⁻ accepting one proton from water   (2) H₂A total dissociation   (3) HA⁻ accepting a proton from water"
  },
  "c04-n-ions-04-08": {
    "prompt": "Equilibrium constant at fixed T · Exactly two reported matches are valid. Identify both. (1) HA⁻ accepting a proton from water → Kw/Ka₁   (2) H₂A total dissociation → Ka   (3) A⁻ + H₂O ⇌ HA + OH⁻ → Ka₂   (4) A²⁻ accepting one proton from water → Kw/Ka₂",
    "solution": "HA⁻ accepting a proton from water → Kw/Ka₁. H₂A total dissociation → Ka₁Ka₂. A⁻ + H₂O ⇌ HA + OH⁻ → Kw/Ka. A²⁻ accepting one proton from water → Kw/Ka₂. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw."
  },
  "c04-n-ions-04-09": {
    "prompt": "Equilibrium constant at fixed T · Which sequence matches these entries in order? (1) HA⁻ accepting a proton from water   (2) HA ⇌ H⁺ + A⁻   (3) A²⁻ accepting one proton from water   (4) HA⁻ losing its proton",
    "solution": "HA⁻ accepting a proton from water → Kw/Ka₁. HA ⇌ H⁺ + A⁻ → Ka. A²⁻ accepting one proton from water → Kw/Ka₂. HA⁻ losing its proton → Ka₂. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw."
  },
  "c04-n-ions-04-10": {
    "prompt": "Equilibrium constant at fixed T · How many of these six entries need correction? (1) HA⁻ losing its proton → Ka₂   (2) A²⁻ accepting one proton from water → Kw/Ka₂   (3) H₂A total dissociation → Kw/Ka   (4) HA ⇌ H⁺ + A⁻ → Ka   (5) A⁻ + H₂O ⇌ HA + OH⁻ → Ka₁Ka₂   (6) HA⁻ accepting a proton from water → Kw/Ka₁",
    "solution": "H₂A total dissociation → Ka₁Ka₂. A⁻ + H₂O ⇌ HA + OH⁻ → Kw/Ka. A²⁻ accepting one proton from water → Kw/Ka₂. HA ⇌ H⁺ + A⁻ → Ka. HA⁻ accepting a proton from water → Kw/Ka₁. HA⁻ losing its proton → Ka₂. Multiply constants for successive steps. Conjugate acid–base constants multiply to Kw. The incorrect entries concern H₂A total dissociation, A⁻ + H₂O ⇌ HA + OH⁻."
  },
  "c04-n-rate-06-01": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). For x = 0.2 and y = 4, what is z?"
  },
  "c04-n-rate-06-02": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). When y = 4 and z ≈ 0.16, which value of x fits?"
  },
  "c04-n-rate-06-03": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). When x = 0.6 and z ≈ 0.58, which value of y fits?"
  },
  "c04-n-rate-06-04": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). At x = 0.4 the second input changes from 2 to 5. What is the signed change in z (final minus initial)?"
  },
  "c04-n-rate-06-05": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). Which (x, y) → z record is inconsistent? Allow for rounding."
  },
  "c04-n-rate-06-06": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). Two independent samples have (x, y) = (0.3, 7) and (0.6, 3). What is the arithmetic mean of their z values?"
  },
  "c04-n-rate-06-07": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). The reported x is 0.625, which is 25% too high. The true y is 6. Find z after correcting x."
  },
  "c04-n-rate-06-08": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). A has y = 5 and z ≈ 0.25. B has x = 0.7 and z ≈ 0.66. Predict z using x from A and y from B."
  },
  "c04-n-rate-06-09": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). The allowed x values are 0.3 and 0.6. The allowed y values are 3 and 7. Find the range (maximum minus minimum) of z over all four combinations."
  },
  "c04-n-rate-06-10": {
    "prompt": "A zero-order reactant is monitored for 10 s before depletion. Use x = initial concentration (M), y = rate constant (mmol/L/s) and z = concentration at 10 s (M). The sum of z across two independent records is 1.22. One record uses (0.6, 6). Which (x, y) pair belongs to the other record? Allow for rounding."
  },
  "c04-n-pblock-09-02": {
    "prompt": "Boron and aluminium comparison · Which option matches “acidic group 13 first oxide”?",
    "solution": "acidic group 13 first oxide → B₂O₃. Small boron has high charge density and favours covalent electron-deficient bonding."
  },
  "c04-n-pblock-09-05": {
    "options": [
      "electron count around B in free BF₃ → B₂O₃",
      "coordination of B in BF₄⁻ → 4",
      "BCl₃ monomer bond angle → 6",
      "acidic group 13 first oxide → 120°"
    ],
    "solution": "acidic group 13 first oxide → B₂O₃. BCl₃ monomer bond angle → 120°. electron count around B in free BF₃ → 6. coordination of B in BF₄⁻ → 4. Small boron has high charge density and favours covalent electron-deficient bonding."
  },
  "c04-n-pblock-09-08": {
    "prompt": "Boron and aluminium comparison · Exactly two reported matches are valid. Identify both. (1) acidic group 13 first oxide → Si   (2) amphoteric group 13 period 3 oxide → Al₂O₃   (3) electron count around B in free BF₃ → 120°   (4) coordination of B in BF₄⁻ → 4",
    "solution": "acidic group 13 first oxide → B₂O₃. amphoteric group 13 period 3 oxide → Al₂O₃. electron count around B in free BF₃ → 6. coordination of B in BF₄⁻ → 4. Small boron has high charge density and favours covalent electron-deficient bonding."
  },
  "c04-n-pblock-09-10": {
    "prompt": "Boron and aluminium comparison · How many of these six entries need correction? (1) acidic group 13 first oxide → Si   (2) coordination of B in BF₄⁻ → 120°   (3) electron count around B in free BF₃ → 4   (4) BCl₃ monomer bond angle → B₂O₃   (5) diagonal relative of B → Al₂O₃   (6) amphoteric group 13 period 3 oxide → 6",
    "solution": "amphoteric group 13 period 3 oxide → Al₂O₃. electron count around B in free BF₃ → 6. coordination of B in BF₄⁻ → 4. BCl₃ monomer bond angle → 120°. acidic group 13 first oxide → B₂O₃. diagonal relative of B → Si. Small boron has high charge density and favours covalent electron-deficient bonding. The incorrect entries concern amphoteric group 13 period 3 oxide, electron count around B in free BF₃, coordination of B in BF₄⁻, BCl₃ monomer bond angle, acidic group 13 first oxide, diagonal relative of B."
  },
  "c04-n-carbonyl-07-01": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which option matches “methanal first acid”?"
  },
  "c04-n-carbonyl-07-02": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which option matches “ethanal”?"
  },
  "c04-n-carbonyl-07-03": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which option matches “propanal”?"
  },
  "c04-n-carbonyl-07-04": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which option matches “benzaldehyde”?"
  },
  "c04-n-carbonyl-07-05": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which entry is correctly matched?"
  },
  "c04-n-carbonyl-07-06": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · One entry is incorrect. Which one needs correcting?"
  },
  "c04-n-carbonyl-07-07": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which sequence matches these entries in order? (1) butanal   (2) propanal   (3) propanone"
  },
  "c04-n-carbonyl-07-08": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Exactly two reported matches are valid. Identify both. (1) propanone → no ordinary oxidation   (2) butanal → butanoic acid   (3) propanal → formic acid   (4) ethanal → benzoic acid"
  },
  "c04-n-carbonyl-07-09": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · Which sequence matches these entries in order? (1) propanone   (2) methanal first acid   (3) butanal   (4) benzaldehyde"
  },
  "c04-n-carbonyl-07-10": {
    "prompt": "Oxidation under mild aldehyde-selective conditions then acid work-up · How many of these six entries need correction? (1) benzaldehyde → butanoic acid   (2) methanal first acid → propanoic acid   (3) butanal → no ordinary oxidation   (4) propanal → benzoic acid   (5) ethanal → formic acid   (6) propanone → acetic acid"
  },
  "c04-n-carbonyl-12-01": {
    "solution": "ethanal → formate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-02": {
    "solution": "propanone → acetate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-03": {
    "solution": "butan-2-one → propanoate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-04": {
    "solution": "acetophenone → benzoate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-05": {
    "solution": "propanone → acetate. acetophenone → benzoate. pentan-2-one → butanoate. pentan-3-one → no haloform reaction. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-06": {
    "solution": "ethanal → formate. butan-2-one → propanoate. pentan-3-one → no haloform reaction. pentan-2-one → butanoate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-07": {
    "solution": "pentan-2-one → butanoate. butan-2-one → propanoate. pentan-3-one → no haloform reaction. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-08": {
    "solution": "pentan-2-one → butanoate. pentan-3-one → no haloform reaction. propanone → acetate. butan-2-one → propanoate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-carbonyl-12-09": {
    "solution": "acetophenone → benzoate. pentan-3-one → no haloform reaction. pentan-2-one → butanoate. ethanal → formate. For a methyl carbonyl RCOCH₃, cleavage leaves RCOO⁻. The methyl carbon becomes haloform."
  },
  "c04-n-chemlab-05-04": {
    "prompt": "Anion identification · Which option matches “classical nitrate ring complex”?",
    "solution": "classical nitrate ring complex → nitrosyl iron species. Identify the ion by its characteristic gas, precipitate or complex rather than colour alone."
  },
  "c04-n-chemlab-05-05": {
    "options": [
      "carbonate with Ca²⁺ → CaCO₃",
      "sulphide with Pb²⁺ → nitrosyl iron species",
      "classical nitrate ring complex → nitrous acid source",
      "nitrite in diazotisation → black PbS"
    ],
    "solution": "sulphide with Pb²⁺ → black PbS. classical nitrate ring complex → nitrosyl iron species. nitrite in diazotisation → nitrous acid source. carbonate with Ca²⁺ → CaCO₃. Identify the ion by its characteristic gas, precipitate or complex rather than colour alone."
  },
  "c04-n-chemlab-05-09": {
    "prompt": "Anion identification · Which sequence matches these entries in order? (1) classical nitrate ring complex   (2) carbonate with Ca²⁺   (3) nitrite in diazotisation   (4) carbonate on acidification",
    "solution": "classical nitrate ring complex → nitrosyl iron species. carbonate with Ca²⁺ → CaCO₃. nitrite in diazotisation → nitrous acid source. carbonate on acidification → CO₂. Identify the ion by its characteristic gas, precipitate or complex rather than colour alone."
  },
  "c04-n-chemlab-05-10": {
    "prompt": "Anion identification · How many of these six entries need correction? (1) nitrite in diazotisation → CaCO₃   (2) sulphide with Pb²⁺ → black PbS   (3) classical nitrate ring complex → nitrosyl iron species   (4) sulphate with Ba²⁺ → white BaSO₄   (5) carbonate with Ca²⁺ → CO₂   (6) carbonate on acidification → nitrous acid source",
    "solution": "carbonate with Ca²⁺ → CaCO₃. carbonate on acidification → CO₂. nitrite in diazotisation → nitrous acid source. sulphate with Ba²⁺ → white BaSO₄. classical nitrate ring complex → nitrosyl iron species. sulphide with Pb²⁺ → black PbS. Identify the ion by its characteristic gas, precipitate or complex rather than colour alone. The incorrect entries concern carbonate with Ca²⁺, carbonate on acidification, nitrite in diazotisation."
  }
};
