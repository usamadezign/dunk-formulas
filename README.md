# Dunk formulas

Small JavaScript functions that work out how high you need to jump to dunk a basketball, and how long you stay in the air.

| What | Formula |
| --- | --- |
| Standing reach (estimate) | height × 1.335 |
| Jump needed to dunk | rim height + 6 in − standing reach |
| Hang time | √(8 × jump ÷ gravity) |
| Highest rim you can dunk on | standing reach + jump − 6 in |

The 6 inches is the space your hand needs above the rim to bring the ball down through it.

## Example

```js
const { standingReach, jumpNeeded, hangTime } = require('./dunk.js');

const reach = standingReach(72);   // 6 ft tall: about 96.1 in
const jump = jumpNeeded(reach);    // about 29.9 in on a 10 ft rim
hangTime(jump);                    // about 0.79 s
```

## Jump needed on a 10 ft rim

| Height | Reach | Jump needed |
| --- | --- | --- |
| 5 ft 6 in | 88.1 in | 37.9 in |
| 5 ft 8 in | 90.8 in | 35.2 in |
| 5 ft 10 in | 93.5 in | 32.5 in |
| 6 ft 0 in | 96.1 in | 29.9 in |
| 6 ft 2 in | 98.8 in | 27.2 in |
| 6 ft 4 in | 101.5 in | 24.5 in |

These use the estimated reach. Two people of the same height can differ by several inches, so a measured reach gives a better answer.

## Use it without code

The same formulas run on the free [dunk calculator](https://dunkcalculatorr.online/), with other rim heights and metric units.
