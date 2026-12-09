/**
 * The page every species page's source list links to: how the species pages
 * are written and checked, and what they draw on most (owner, 9 December
 * 2026). The pages carry no citation marks in their text, as arboretum and
 * extension pages do not; this page, and the list at the end of each species
 * page, are where a reader can check the work. Generated at build time beside
 * the species pages, sharing their header and stylesheet.
 */

import { esc, shell } from './species-pages.mjs';

const REFERENCES = [
  ['Silvics of North America', 'USDA Forest Service', 'https://research.fs.usda.gov/silvics'],
  ['Fire Effects Information System', 'USDA Forest Service', 'https://www.fs.usda.gov/database/feis/'],
  ['Morton Arboretum, Trees and Plants', 'Lisle, Illinois', 'https://mortonarb.org/plant-and-protect/trees-and-plants/'],
  ['Missouri Botanical Garden, Plant Finder', 'St. Louis, Missouri', 'https://www.missouribotanicalgarden.org/plantfinder/plantfindersearch.aspx'],
  ['Trees and Shrubs Online', 'International Dendrology Society', 'https://www.treesandshrubsonline.org/'],
  ['Extension Gardener Plant Toolbox', 'NC State Extension', 'https://plants.ces.ncsu.edu/'],
  ['Landscape Plants', 'Oregon State University', 'https://landscapeplants.oregonstate.edu/'],
  ['The Gymnosperm Database', 'conifers.org', 'https://www.conifers.org/'],
  ['Flora of North America', 'Flora of North America Association', 'http://floranorthamerica.org/'],
  ['European Atlas of Forest Tree Species', 'European Commission Joint Research Centre', 'https://forest.jrc.ec.europa.eu/en/european-atlas/'],
];

export function renderAboutSourcesPage({ base, config }) {
  const body = `<main class="page">
  <h1>About our sources</h1>
  <p class="label">How the species pages are written and checked</p>

  <p class="desc">
    The species pages are for anyone curious about the trees and plants on
    the University of Vermont campus. They are written in plain language, for
    reading on a walk rather than for study, so the text carries no citation
    marks. Instead, each page ends with a list of what it draws on, and this
    page explains how that list is made.
  </p>

  <h2>How a page is written</h2>
  <p class="desc">
    Each note is drafted in our own words, then checked claim by claim
    against published references, more than one where we can. Anything the
    references do not bear out is corrected or cut. Where a fact comes from
    a single study, such as which birds carried a cherry's seeds to the top
    of a volcano in Japan, the text says so in passing.
  </p>
  <p class="desc">
    Some figures need a word of explanation. Counts of the caterpillars a
    plant feeds come from Douglas Tallamy and Kimberley Shropshire's 2009
    survey of host plants in the mid-Atlantic states, and they are counts
    for a whole genus: "maples as a group", not one kind of maple.
  </p>

  <h2>What we draw on most</h2>
  <ul class="desc">
    ${REFERENCES.map(([name, who, url]) => `<li><a href="${esc(url)}" rel="noopener">${esc(name)}</a>, ${esc(who)}</li>`).join('\n    ')}
  </ul>
  <p class="desc">
    Along with these come university extension services, arboreta and
    botanical gardens, and published studies, each named in the list at the
    end of the page it supports. The short description at the top of a page
    and its first Worth knowing note are written and checked the same way,
    though their sources are not yet listed.
  </p>

  <h2>Photos and maps</h2>
  <p class="desc">
    Photos are used under licenses that allow reuse, and each is credited at
    the end of its page. Range maps credit the data they are drawn from in
    the same place.
  </p>

  <h2>Corrections</h2>
  <p class="desc">
    If something looks wrong, please tell us at
    <a href="mailto:${esc(config.contactEmail)}?subject=${encodeURIComponent(`${config.siteName} sources`)}">${esc(config.contactEmail)}</a>.
  </p>
</main>`;

  return shell({
    title: `About our sources — ${config.siteName}`,
    description: `How the species pages of ${config.siteName} are written and checked, and what they draw on.`,
    base, body, root: '../',
  });
}
