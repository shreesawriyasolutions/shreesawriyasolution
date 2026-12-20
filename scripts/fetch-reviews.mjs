// Fetches Google reviews for the business and writes google-reviews.json
// Needs env: GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID
// The Place ID looks like "ChIJ..." (not the g.page short-link code, not a CID).
// The API key must allow server-side calls: no HTTP-referrer restriction,
// and "Places API (New)" must be enabled in the Google Cloud project.
import { writeFileSync } from 'node:fs';

const key = (process.env.GOOGLE_PLACES_API_KEY || '').trim();
let placeId = (process.env.GOOGLE_PLACE_ID || '').trim().replace(/^places\//, '');

const missing = [];
if (!key) missing.push('GOOGLE_PLACES_API_KEY');
if (!placeId) missing.push('GOOGLE_PLACE_ID');
if (missing.length) {
  console.error(`::error::Missing repository secret(s): ${missing.join(', ')}. ` +
    'Add them in GitHub repo Settings -> Secrets and variables -> Actions.');
  process.exit(1);
}
if (!/^ChI[A-Za-z0-9_-]+$/.test(placeId)) {
  console.error('::warning::GOOGLE_PLACE_ID does not look like a Place ID (expected it to start with "ChI"). ' +
    'Find the real Place ID at https://developers.google.com/maps/documentation/places/web-service/place-id');
}

const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
let res;
for (let attempt = 1; attempt <= 3; attempt++) {
  res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews'
    }
  });
  if (res.ok || (res.status < 500 && res.status !== 429)) break;
  console.error(`Places API attempt ${attempt} failed with ${res.status}, retrying...`);
  await new Promise(r => setTimeout(r, attempt * 2000));
}
if (!res.ok) {
  const body = await res.text();
  let hint = '';
  if (res.status === 400) hint = 'Likely a wrong GOOGLE_PLACE_ID (use the ChIJ... Place ID).';
  if (res.status === 403) hint = 'Likely the API key: enable "Places API (New)", check billing is on, ' +
    'and remove any HTTP-referrer restriction (this call comes from a GitHub server, not a browser).';
  if (res.status === 404) hint = 'Place not found: GOOGLE_PLACE_ID is probably wrong.';
  console.error(`::error::Places API error ${res.status}. ${hint}`);
  console.error(body.slice(0, 1000));
  process.exit(1);
}
const p = await res.json();

const out = {
  updated: new Date().toISOString(),
  rating: p.rating ?? null,
  total: p.userRatingCount ?? null,
  mapsUrl: p.googleMapsUri ?? null,
  reviews: (p.reviews || [])
    .map(r => ({
      author: r.authorAttribution?.displayName || 'Google User',
      authorUrl: r.authorAttribution?.uri || null,
      rating: r.rating || 5,
      text: (r.originalText?.text || r.text?.text || '').trim(),
      when: r.relativePublishTimeDescription || ''
    }))
    .filter(r => r.text && r.rating >= 4)
};

if (!out.reviews.length) {
  console.error('::error::Places API returned no usable reviews; keeping the existing google-reviews.json.');
  process.exit(1);
}

writeFileSync('google-reviews.json', JSON.stringify(out, null, 2) + '\n');
console.log(`Saved ${out.reviews.length} reviews (rating ${out.rating}, total ${out.total})`);
