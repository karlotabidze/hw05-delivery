# hw05-delivery

Terminal output (`node delivery.js`):

```
Order of 42 GEL, 6 km away: delivery costs 6 GEL, total to pay is 48 GEL.
```

## Test cases

| Case | orderTotal | distanceKm | isMember | Output |
| --- | --- | --- | --- | --- |
| Member | 30 | 10 | true | Order of 30 GEL, 10 km away: delivery is free, total to pay is 30 GEL. |
| Big order | 60 | 8 | false | Order of 60 GEL, 8 km away: delivery is free, total to pay is 60 GEL. |
| Small order, far | 20 | 12 | false | Order of 20 GEL, 12 km away: delivery costs 9 GEL, total to pay is 29 GEL. |

## Error I ran into

ReferenceError: distanceKM is not defined. I typed `distanceKM` instead of `distanceKm` in the calculation. Fixed it by using the exact variable name `distanceKm`.
