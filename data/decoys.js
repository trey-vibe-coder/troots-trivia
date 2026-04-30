export const DECOYS = {
  "UT Athletics": [
    "Vince Young","Earl Campbell","Ricky Williams","Colt McCoy","Sam Ehlinger",
    "Kevin Durant","Tarrant County","Texas A&M","Baylor","TCU","2014","Big 12 East",
    "Roger Staubach","Jamaal Charles","The Eyes Have It",
  ],
  "Texas Rangers": [
    "Mike Trout","Derek Jeter","Kirby Puckett","Aaron Judge","Mookie Betts",
    "Albert Pujols","Joe DiMaggio","1989","2007","Anaheim Angels","Tampa Bay Rays",
    "Josh Hamilton","Pudge Rodriguez","Adrian Beltre","Michael Young",
  ],
  "Dune": [
    "Ridley Scott","Christopher Nolan","Steven Spielberg","James Cameron",
    "John Williams","Daniel Pemberton","Trent Reznor","$320 million","$95 million",
    "George Lucas","Peter Jackson","Studio Ghibli","Edge of Tomorrow","2026","Caladan",
  ],
  "Austin TX": [
    "Houston","Dallas","San Antonio","Galveston","1953","1881","1972","1903",
    "Lady Bird Lake","Town Lake","Mount Bonnell","Zilker","Barton Springs",
    "South by Southwest","Sixth Street",
  ],
  "Obscure Facts": [
    "Antarctica","The Mariana Trench","Atlantis","Greenland","1492","Honeybees",
    "Pangaea","Mercury","Pluto","Neptune","Hieroglyphs","Stonehenge","Mongolia",
    "Bermuda Triangle","Vatican City",
  ],
};

export function getDecoy(category, existing) {
  const pool = DECOYS[category] || DECOYS["Obscure Facts"];
  const taken = new Set((existing || []).map(s => String(s).toLowerCase()));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  for (const d of shuffled) if (!taken.has(d.toLowerCase())) return d;
  return pool[Math.floor(Math.random() * pool.length)];
}
