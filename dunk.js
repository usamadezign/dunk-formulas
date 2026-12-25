// Dunk formulas. All lengths are in inches.
const G = 386.09; // gravity in inches per second squared

// Estimated standing reach from height. Measure it if you can: arm length varies.
const standingReach = (height) => height * 1.335;

// Vertical jump needed to dunk. The hand has to get about 6 inches above the rim.
const jumpNeeded = (reach, rim = 120, clearance = 6) => Math.max(0, rim + clearance - reach);

// Hang time in seconds for a given vertical jump: t = sqrt(8h / g)
const hangTime = (jump) => Math.sqrt((8 * jump) / G);

// Highest rim you can dunk on with your reach and jump.
const highestRim = (reach, jump, clearance = 6) => reach + jump - clearance;

module.exports = { standingReach, jumpNeeded, hangTime, highestRim };
