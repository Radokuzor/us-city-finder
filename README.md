# US City Finder — rank & rent opportunity scorer

Live: **https://radokuzor.github.io/us-city-finder/**

Finds the most profitable US cities to build rank-and-rent sites in.

## What it does

1. Pulls every US place from the **US Census Bureau API** (ACS 5-year 2022):
   - `B19013_001E` median household income
   - `B01003_001E` total population
2. You pick a niche (water damage, roofing, HVAC, foundation, plumbing, tree service,
   junk removal, garage door, electrician, personal injury, mold, solar). Each carries a
   CPC range, lead value and high-intent local keyword templates.
3. It scores each city 0-100:

   `score = (income_score * 0.5 + population_score * 0.5) * cpc_weight`

   - income_score: $60k = 0, $150k = 100
   - population_score: 50k-300k = 100 (the rank & rent sweet spot), 20k-50k = 55,
     300k-500k = 75, 500k+ = 40, under 20k = 20
   - cpc_weight: niche midpoint CPC / 20, capped at 1.5x

4. Filter by state, population and income. Sort by score, income or population.
   Export the shortlist to CSV.

## Running it

**Hosted (recommended):** open https://radokuzor.github.io/us-city-finder/

**Locally:** the page fetches the Census API, so it needs to be served over http, not
opened as a file (CORS).

```bash
node launch.js          # serves on http://localhost:8080 and opens the browser
# or
python3 -m http.server 8080
```

## Notes

- Single file, no dependencies, no build step. All logic lives in `index.html`.
- `launch.js` is only a local convenience server. The hosted version does not need it.
- The Census API key is a free public key and is inline in `index.html`. To rotate it,
  get a new one at https://api.census.gov/data/key_signup.html and replace `API_KEY`.
