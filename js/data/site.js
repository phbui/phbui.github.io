// The words that belong to the page and to no single work.
export const ACADEMIC = 'https://phbui.github.io/academic/';
// the folder of the data. The build puts a name with a number here, so a browser may keep its files
export const FILES = globalThis.WORKING_MODEL_FILES ?? 'data';
export const SITE = {
  name: 'phi bui',
  world: 'i build robots and tools for cities. tap a city.',
  how: 'every landmark on the map is a city. tap one to go in.',
  plain: 'i build robots and tools for cities. all of it is in the list.',
};
export const LINKS = [
  ['phi.bui@nyu.edu', 'mailto:phi.bui@nyu.edu'],
  ['linkedin', 'https://www.linkedin.com/in/phi-bui/'],
  ['github', 'https://github.com/phbui'],
  ['google scholar', 'https://scholar.google.com/citations?user=wFBXu1sAAAAJ'],
  ['cv (pdf)', 'https://phbui.github.io/academic/assets/Philip-Bui-CV.pdf'],
];
// earlier versions of this site, newest first. archive/README.md says how to add one
export const ARCHIVE = [
  { name: 'the robot', years: '2023 to 2026', line: 'a black and red page with a wireframe robot that turns as you scroll.', href: 'archive/robot/' },
  { name: 'the desert', years: '2023', line: 'a cream page with hand-drawn cacti and hills, and two school projects.', href: 'archive/desert/' },
];
export const KINDS = [
  ['project', 'things i made'],
  ['job', 'jobs'],
  ['paper', 'papers and talks'],
  ['school', 'school'],
  ['honor', 'honors'],
];
// the shelf holds the works that no record ties to a place. It has the shape of a city record, so the list and the cards treat it like one
export const SHELF = {
  id: 'shelf',
  plate: 'no address',
  country: '',
  lon: -121, // open sea off mexico, far from every city and still in the first view
  lat: 14,
  lead: 'that no record ties to a place.',
  next: 'next on the shelf',
  places: [{ id: 'shelf', plate: 'no address', precision: 'none', where: 'no address. it stands on the shelf in the sea.' }],
};
