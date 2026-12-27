# hw05-delivery

ტერმინალის შედეგი (`node delivery.js`):

```
Order of 42 GEL, 6 km away: delivery costs 6 GEL, total to pay is 48 GEL.
```

## სატესტო შემთხვევები

| შემთხვევა | orderTotal | distanceKm | isMember | შედეგი |
| --- | --- | --- | --- | --- |
| წევრი | 30 | 10 | true | Order of 30 GEL, 10 km away: delivery is free, total to pay is 30 GEL. |
| დიდი შეკვეთა | 60 | 8 | false | Order of 60 GEL, 8 km away: delivery is free, total to pay is 60 GEL. |
| პატარა შეკვეთა, შორს | 20 | 12 | false | Order of 20 GEL, 12 km away: delivery costs 9 GEL, total to pay is 29 GEL. |

## შეცდომა, რომელიც შემხვდა

ReferenceError: distanceKM is not defined. გამოთვლაში `distanceKm`-ის ნაცვლად დავწერე `distanceKM`. გამოვასწორე ცვლადის ზუსტი სახელით, `distanceKm`.
