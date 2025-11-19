export async function fetchCompanies(signal) {
// fetch from the static JSON in public/
const res = await fetch('/companies.json', { signal });
if (!res.ok) throw new Error('Failed to load companies');
return res.json();
}