import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import './styles.css';

import { expandCityTrees, loadData } from './data';
import { indexByTag, normalizeTag } from './accession';
import { type Covered, PlantMap, escapeHtml } from './map';
import { renderCityDetail, renderDetail, renderResultItem, type TourStop } from './detail';
import { legendFor, ORIGIN_LABELS, TYPE_LABELS, typesInUse } from './palette';
import { CITY_WORDING, notableFacts } from './notable';
import { MONTH_NAMES, SEASON_LABELS, SEASON_STATES, summarizeSeason, swatch } from './season';
import {
  applyFilters, emptyFilters, facetCounts, isFilterActive, toCsv,
} from './filters';
import { distanceMeters } from './geo';
import { initPanelSplit } from './panel-split';
import { showFull } from './photos';
import { SHARE_BUTTON, renderShareMenu } from './share';
import type { CityTree, ColorBy, Dataset, FilterState, Plant, Tour } from './types';
import type { TreeDisplay } from './tree-display';
import { proseHtml } from '../scripts/lib/sci-names.mjs';

/** Prose from the data files: escaped, with *marked* scientific names in italics. */
const prose = (s: string): string => proseHtml(s, escapeHtml);

const BASE = import.meta.env.BASE_URL;
const MAX_RESULTS_RENDERED = 250;

const $ = <T extends HTMLElement>(sel: string): T => {
  const el = document.querySelector<T>(sel);
  if (!el) throw new Error(`missing element: ${sel}`);
  return el;
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');

class App {
  private filters: FilterState = emptyFilters();
  private results: Plant[] = [];
  private selected: Plant | null = null;
  /** Burlington's trees, expanded once and drawn only when asked for. */
  private cityTrees: CityTree[] = [];
  private showCity = false;
  private colorBy: ColorBy = 'type';
  /** The month "Color by season" shows: this month, until stepped. */
  private month = new Date().getMonth() + 1;
  private userPos: { lat: number; lng: number } | null = null;
  private readonly byId: Map<string, Plant>;
  /** Trees by the number on the trunk. Built once; search hits it per keystroke. */
  private readonly byTag: Map<string, Plant>;
  private readonly map: PlantMap;

  constructor(
    private readonly dataset: Dataset,
    private readonly plants: Plant[],
  ) {
    this.byId = new Map(plants.map((p) => [p.id, p]));
    this.byTag = indexByTag(plants);
    for (const [id, facts] of notableFacts(plants)) this.byId.get(id)!.notable = facts;
    for (const tour of dataset.tours ?? []) {
      tour.stops.forEach((s, i) => {
        const p = this.byId.get(s.plantId);
        if (p) p.tourStops = { ...p.tourStops, [tour.id]: i + 1 };
      });
    }
    this.cityTrees = expandCityTrees(dataset);
    // Ranked among themselves, never against UVM's trees.
    const cityNotes = notableFacts(this.cityTrees.map((t) => ({ ...t, status: 'active' })), CITY_WORDING);
    for (const tree of this.cityTrees) tree.notable = cityNotes.get(tree.id);
    this.map = new PlantMap($('#map'), dataset, plants, {
      onSelect: (plant) => this.select(plant),
      onSelectCityTree: (tree) => this.selectCityTree(tree),
      onBasemapTrouble: (name) =>
        this.toast(`The ${name} basemap is not loading. Pick another from the layers control, bottom right.`),
      // On a phone the record is a sheet over the map; a tap on the map
      // beside it puts it away, as the × does. On a desktop the record is a
      // column of its own and stays until it is closed.
      onMapClick: () => {
        if (window.matchMedia('(max-width: 48rem)').matches && !$('#detail').hidden) this.select(null);
      },
      // The map's own "Campus outline" box is the outline's box here too.
      onOutlineChange: (visible) => {
        const ids = this.shownCampusAreas();
        for (const id of this.outlineIds()) {
          if (visible) ids.add(id);
          else ids.delete(id);
        }
        this.setCampusAreas(ids);
      },
    });

    document.title = `Map Explorer — ${dataset.config.siteName}`;
    $('#site-name').textContent = dataset.config.shortName;
    $('#site-tagline').textContent = dataset.config.tagline;

    this.buildFilterUi();
    this.renderTourList();
    initPanelSplit($('.panel'), $('#filters'), $('#panel-split'));
    this.bindEvents();
    this.refresh();
    this.applyUrlState();
  }

  // ---- filter panel ------------------------------------------------------

  /** Plant types on the map, UVM's and the city's: what the filter and legend offer. */
  private typesShown(): string[] {
    return typesInUse(this.dataset.vocab.plantTypes, [...this.plants, ...this.cityTrees]);
  }

  private buildFilterUi(): void {
    const { vocab, collections } = this.dataset;
    const families = [...new Set(this.plants.map((p) => p.taxon.family))].sort();

    $('#facet-type').innerHTML = this.typesShown()
      .map((t) => checkbox('types', t, TYPE_LABELS[t] ?? titleCase(t)))
      .join('');
    $('#facet-origin').innerHTML = vocab.origins
      .map((o) => checkbox('origins', o, ORIGIN_LABELS[o] ?? titleCase(o)))
      .join('');
    $('#facet-condition').innerHTML = vocab.conditions.map((c) => checkbox('conditions', c, titleCase(c))).join('');
    $('#facet-collection').innerHTML = collections.map((c) => checkbox('collections', c.id, c.name)).join('');
    $('#facet-family').innerHTML = families.map((f) => checkbox('families', f, f)).join('');

    const bloom = $<HTMLSelectElement>('#filter-bloom');
    bloom.innerHTML =
      '<option value="">Any month</option>' +
      MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
  }

  private renderFacetCounts(): void {
    const update = (
      container: string,
      facet: keyof FilterState,
      valueOf: (p: Plant) => string | null,
    ) => {
      const counts = facetCounts(this.plants, this.filters, facet, valueOf);
      for (const label of $(container).querySelectorAll<HTMLLabelElement>('label')) {
        const input = label.querySelector<HTMLInputElement>('input')!;
        const n = counts.get(input.value) ?? 0;
        label.querySelector('.facet-count')!.textContent = String(n);
        // Never disable a checked box, or the user cannot undo their own choice.
        label.classList.toggle('is-empty', n === 0 && !input.checked);
      }
    };

    update('#facet-type', 'types', (p) => p.taxon.type);
    update('#facet-origin', 'origins', (p) => p.taxon.origin);
    update('#facet-condition', 'conditions', (p) => p.condition);
    update('#facet-collection', 'collections', (p) => p.collection?.id ?? null);
    update('#facet-family', 'families', (p) => p.taxon.family);

    // With its own choice relaxed, like the others, so the number says how
    // many ticking it would show rather than dropping to what is on screen.
    const relaxed = { ...this.filters, dedicated: false };
    $('#dedicated-count').textContent = String(
      applyFilters(this.plants, relaxed).filter((p) => p.dedicationLabel).length,
    );
    $('#notable-count').textContent = String(
      applyFilters(this.plants, { ...this.filters, notable: false }).filter((p) => p.notable?.length).length,
    );
  }

  private renderLegend(): void {
    const season = this.colorBy === 'season' ? summarizeSeason(this.results, this.month) : null;
    const entries = season
      // Counted from the trees the filters let through, and only the states
      // that month has: no "Fall color (0)" in May.
      ? SEASON_STATES.filter((s) => season.counts[s] > 0).map((s) => ({
        label: `${SEASON_LABELS[s]} (${season.counts[s].toLocaleString()})`,
        color: swatch(season.colors[s]),
      }))
      : legendFor(this.colorBy, this.dataset, this.typesShown());
    $('#legend-items').innerHTML = entries
      .map(
        (e) =>
          `<li><span class="swatch" style="background:${escapeHtml(e.color)}"></span>${escapeHtml(titleCase(e.label))}</li>`,
      )
      .join('');

    $('#season-month').hidden = !season;
    $('#season-picks').hidden = !season;
    if (!season) return;
    $('#season-month-name').textContent = MONTH_NAMES[this.month - 1]!;
    // The list ignores a species already picked from it, so the others stay
    // in reach and the picked one can be tapped again to show everything.
    const chosen = this.filters.taxon;
    const pool = chosen === null ? season : summarizeSeason(applyFilters(this.plants, { ...this.filters, taxon: null }), this.month);
    const picks = pool.picks.slice(0, 6);
    $('#season-picks-list').innerHTML = picks.length
      ? picks.map((p) =>
        `<li><button type="button" data-taxon="${escapeHtml(p.taxon.id)}" aria-pressed="${p.taxon.id === chosen}" ` +
        `title="${p.taxon.id === chosen ? 'Show every tree again' : `Show only ${escapeHtml(p.taxon.common)} on the map`}">` +
        `<span class="swatch" style="background:${escapeHtml(p.color)}"></span>` +
        `<span>${escapeHtml(p.taxon.common)} <span class="pick-state">${escapeHtml(SEASON_LABELS[p.state].toLowerCase())}</span></span>` +
        `<span class="pick-n">${p.n}</span></button></li>`).join('')
      : '<li class="empty">Nothing showy this month: evergreens and bark.</li>';
  }

  /** "Color by season" on or off, or a new month for it. */
  private applySeason(): void {
    this.map.setColorBy(this.colorBy, this.plants, this.month);
    this.renderLegend();
  }

  // ---- core loop ---------------------------------------------------------

  private refresh(): void {
    this.results = applyFilters(this.plants, this.filters);
    if (this.userPos) {
      const { lat, lng } = this.userPos;
      this.results.sort(
        (a, b) =>
          distanceMeters(lat, lng, a.lat, a.lng) - distanceMeters(lat, lng, b.lat, b.lng),
      );
    }
    // On a tour, the stops in walking order.
    const tour = this.activeTour();
    if (tour) this.results.sort((a, b) => a.tourStops![tour.id]! - b.tourStops![tour.id]!);
    this.map.show(this.results);
    this.map.showTour(tour ? this.tourPlants(tour) : null);
    $('#tour-filter').hidden = !tour;
    $('#tour-filter-name').textContent = tour?.name ?? '';
    this.renderCityTrees();
    this.renderTaxonFilter();
    this.renderResults();
    this.renderFacetCounts();
    this.renderLegend();
    $('#clear-filters').hidden = !isFilterActive(this.filters);
  }

  private renderResults(): void {
    const n = this.results.length;
    const total = this.plants.filter((p) => p.status === 'active').length;
    $('#result-count').textContent =
      n === total ? `${total.toLocaleString()} plants` : `${n.toLocaleString()} of ${total.toLocaleString()} plants`;

    const shown = this.results.slice(0, MAX_RESULTS_RENDERED);
    const pos = this.userPos;
    // The list is about to be replaced, and the result being pointed at with it.
    this.map.hover(null);
    $('#results').innerHTML = shown
      .map((p) =>
        renderResultItem(p, pos ? distanceMeters(pos.lat, pos.lng, p.lat, p.lng) : undefined),
      )
      .join('');

    $('#results-more').textContent =
      n > shown.length ? `Showing the first ${shown.length}. Narrow your search to see the rest.` : '';
    $('#results-empty').hidden = n > 0;
  }

  private select(plant: Plant | null): void {
    this.selected = plant;
    const panel = $('#detail');
    if (!plant) {
      panel.hidden = true;
      panel.innerHTML = '';
      this.map.clearFocus();
      this.setUrlParam('plant', null);
      document.body.classList.remove('has-detail');
      return;
    }
    panel.hidden = false;
    panel.innerHTML =
      `<button type="button" class="detail-close" data-action="close-detail" aria-label="Close">&times;</button>` +
      SHARE_BUTTON +
      renderDetail(plant, this.dataset, BASE, this.tourStopOf(plant));
    panel.scrollTop = 0;
    this.map.focus(plant, 20, this.coveredByRecord());
    this.setUrlParam('plant', plant.id);
    document.body.classList.add('has-detail');
  }

  /**
   * A Burlington tree's record. Clears any UVM selection first: one panel, and
   * two trees selected at once would leave the map ringing one and describing
   * the other.
   */
  /** Every campus area's id, outline first, as campus-areas.geojson lists them. */
  private allCampusAreas(): Set<string> {
    return new Set(this.dataset.campusAreas.features.map((f) => f.properties.area_id));
  }

  /** The whole-campus outline's id: what shows when the map opens. */
  private outlineIds(): Set<string> {
    return new Set(this.dataset.campusAreas.features
      .filter((f) => f.properties.kind === 'boundary').map((f) => f.properties.area_id));
  }

  /** The areas whose boxes are ticked in the panel. */
  private shownCampusAreas(): Set<string> {
    return new Set(
      [...document.querySelectorAll<HTMLInputElement>('#campus-area-toggles input:checked')].map((i) => i.dataset.area!),
    );
  }

  /**
   * The Campus boundaries section: one box per area, and an "All" box over
   * them that is ticked when every area shows, empty when none does, and
   * part-filled in between. A click shows everything, or, when everything
   * already shows, hides it all.
   */
  private buildCampusToggles(): void {
    const features = this.dataset.campusAreas.features;
    $('#campus-area-toggles').innerHTML = features.map((f) => {
      const p = f.properties;
      const name = p.kind === 'boundary' ? 'Whole-campus outline' : p.name;
      return `<label>
        <input type="checkbox" data-area="${escapeHtml(p.area_id)}">
        <span class="area-swatch${p.kind === 'boundary' ? ' area-swatch--outline' : ''}" style="--swatch:${escapeHtml(p.color ?? '#154734')}" aria-hidden="true"></span>
        <span class="facet-label">${escapeHtml(name)}</span>
      </label>`;
    }).join('');
    $('#show-campus-note').hidden = !features.some((f) => f.properties.provisional);

    $('#campus-area-toggles').addEventListener('change', () => this.setCampusAreas(this.shownCampusAreas()));
    $<HTMLInputElement>('#show-campus').addEventListener('change', (e) => {
      this.setCampusAreas((e.target as HTMLInputElement).checked ? this.allCampusAreas() : new Set());
    });
    // The outline alone to start: the areas are there to be asked for.
    this.setCampusAreas(this.outlineIds());
  }

  /** Show these campus areas, and make every box in the section agree. */
  private setCampusAreas(ids: Set<string>): void {
    const boxes = document.querySelectorAll<HTMLInputElement>('#campus-area-toggles input');
    for (const box of boxes) box.checked = ids.has(box.dataset.area!);
    const all = $<HTMLInputElement>('#show-campus');
    // Part-filled reads as unticked underneath, so a click on it shows all.
    all.checked = ids.size === boxes.length;
    all.indeterminate = ids.size > 0 && ids.size < boxes.length;
    this.map.showCampusAreas(ids);
  }

  private selectCityTree(tree: CityTree): void {
    this.select(null);
    const panel = $('#detail');
    panel.hidden = false;
    panel.innerHTML =
      `<button type="button" class="detail-close" data-action="close-detail" aria-label="Close">&times;</button>` +
      renderCityDetail(tree, BASE);
    panel.scrollTop = 0;
    document.body.classList.add('has-detail');
  }

  private renderCityTrees(): void {
    if (!this.showCity) {
      this.map.hideCityTrees();
      $('#filter-city-count').textContent = '';
      return;
    }
    // The same filters as the UVM layer, so the two never disagree about what
    // is being looked at. They stay out of the result list and the counts,
    // which are the university's collection.
    const shown = applyFilters(this.cityTrees, this.filters);
    const total = this.cityTrees.length;
    this.map.showCityTrees(shown);
    $('#filter-city-count').textContent = shown.length === total
      ? `${total.toLocaleString()} shown`
      : `${shown.length.toLocaleString()} of ${total.toLocaleString()} shown`;
  }

  /**
   * Get out of the way and show what was found.
   *
   * On a phone the panel is a drawer over the map, and it has more staying
   * power than it should: the way to dismiss it is a hamburger button people
   * take a while to find. So asking for results — pressing Enter, or tapping
   * Zoom to results — closes it. The class does nothing above the narrow
   * breakpoint, where the panel is a permanent column, so this is safe to do
   * unconditionally.
   */
  private revealResults(exact: Plant | null): void {
    document.body.classList.remove('panel-open');
    // Lowering the keyboard needs an explicit blur, and only matters where
    // there is one. On a desktop, keeping focus lets you refine the search
    // without reaching for the mouse.
    if (window.matchMedia('(max-width: 48rem)').matches) {
      $<HTMLInputElement>('#search').blur();
    }
    // A tag names one tree, so open its record — that is what somebody typing
    // a number off a trunk is after, and it saves them hunting for the marker
    // that was just zoomed to. Any other search is about a set, and a record
    // left open from the last one describes none of what is now on screen, so
    // it goes away rather than sitting there looking current.
    this.select(exact);
    if (!exact) this.map.fitTo(this.results);
  }

  /**
   * The one plant whose tag is exactly the number typed.
   *
   * "772" legitimately matches UVM-0772 and UVM-2772, and the list is right to
   * show both. But somebody typing a bare number is almost always reading it
   * off a trunk, and the tree they are standing under is the one whose tag
   * says 772 — not a fit that averages it with one across campus.
   *
   * Only counts when that plant is among the current results: a filter may
   * have excluded it, and flying to a marker that is not drawn is worse than
   * fitting the ones that are.
   */
  private exactTagMatch(query: string): Plant | null {
    const tag = normalizeTag(query);
    if (!tag) return null;
    // Looked up against the tag the tree wears, not derived from its id. For
    // most trees the two still agree, but UVM-0105 wears tag 3497 and typing
    // 3497 has to land on it.
    const plant = this.byTag.get(tag);
    return plant && this.results.includes(plant) ? plant : null;
  }

  // ---- URL state ---------------------------------------------------------

  /**
   * Clusters or every tree. In the URL like the city trees, so a shared link
   * shows what its sender saw; absent means clusters, the default.
   */
  private setTreeDisplay(display: TreeDisplay): void {
    this.map.setDisplay(display);
    document.querySelectorAll<HTMLButtonElement>('.tree-display button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.display === display));
    });
    this.setUrlParam('trees', display === 'every' ? 'every' : null);
  }

  /**
   * How much of the map the open record covers: the bottom of it on a phone,
   * where the record is a sheet across the full width, or the right side on
   * a desktop, where it is a column over the map.
   */
  private coveredByRecord(): Covered {
    const panel = $('#detail');
    if (panel.hidden) return { right: 0, bottom: 0 };
    const m = $('#map').getBoundingClientRect();
    const d = panel.getBoundingClientRect();
    const overlap = (a0: number, a1: number, b0: number, b1: number) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
    if (!overlap(m.left, m.right, d.left, d.right) || !overlap(m.top, m.bottom, d.top, d.bottom)) return { right: 0, bottom: 0 };
    return d.width >= m.width - 2
      ? { right: 0, bottom: Math.max(0, m.bottom - d.top) }
      : { right: Math.max(0, m.right - d.left), bottom: 0 };
  }

  // ---- walking tours -----------------------------------------------------

  private activeTour(): Tour | undefined {
    const id = this.filters.tour;
    return id === null ? undefined : this.dataset.tours?.find((t) => t.id === id);
  }

  private tourPlants(tour: Tour): Plant[] {
    return tour.stops.map((s) => this.byId.get(s.plantId)).filter((p): p is Plant => p !== undefined);
  }

  /** Where a tree sits on the tour being walked, if it is on it. */
  private tourStopOf(plant: Plant): TourStop | undefined {
    const tour = this.activeTour();
    const n = tour && plant.tourStops?.[tour.id];
    if (!tour || !n) return undefined;
    const stops = this.tourPlants(tour);
    const next = stops[n] ?? null;
    return {
      tour, index: n - 1, prev: stops[n - 2] ?? null, next,
      toNext: next ? distanceMeters(plant.lat, plant.lng, next.lat, next.lng) : null,
    };
  }

  private renderTourList(): void {
    const tours = this.dataset.tours ?? [];
    $('#tours').hidden = tours.length === 0;
    $('#tour-list').innerHTML = tours.map((t) => {
      const mi = t.lengthM / 1609.34;
      return `<li><button type="button" class="tour-pick" data-tour="${escapeHtml(t.id)}">
        <span class="tour-pick-name">${escapeHtml(t.name)}</span>
        <span class="tour-pick-meta">${t.stops.length} stops &middot; about ${mi < 0.95 ? mi.toFixed(1) : Math.round(mi)} mi from stop to stop</span>
        <span class="tour-pick-desc">${prose(t.description)}</span>
      </button>
      <a class="tour-walk" href="${BASE}fieldguide/?walk=${encodeURIComponent(t.id)}">Walk it with the field guide, stop by stop &rsaquo;</a></li>`;
    }).join('');
  }

  /**
   * Start a tour: the map shows only its stops, numbered and joined in
   * order, and opens the first. Other filters are lifted, since a tour hides
   * nothing on it.
   */
  private startTour(id: string, openFirst = true): void {
    const tour = this.dataset.tours?.find((t) => t.id === id);
    if (!tour) return;
    this.filters = { ...emptyFilters(), tour: id };
    $<HTMLFormElement>('#filters').reset();
    $<HTMLInputElement>('#search').value = '';
    $('#filter-dbh-value').textContent = 'Any size';
    this.setUrlParam('taxon', null);
    this.setUrlParam('tour', null);
    this.setUrlParam('walk', id);
    this.refresh();
    const stops = this.tourPlants(tour);
    this.map.fitTo(stops);
    if (openFirst && stops[0]) this.select(stops[0]);
  }

  private endTour(): void {
    if (this.filters.tour === null) return;
    this.filters.tour = null;
    this.setUrlParam('tour', null);
    this.setUrlParam('walk', null);
    this.refresh();
    // The record stays open, without the tour bar.
    if (this.selected) this.select(this.selected);
  }

  private setUrlParam(key: string, value: string | null): void {
    const url = new URL(location.href);
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    history.replaceState(null, '', url);
  }

  /**
   * Deep links are how the physical labels work: a QR code on a tree encodes
   * ?plant=<accession>, and scanning it should land on that plant's record.
   */
  private applyUrlState(): void {
    const params = new URLSearchParams(location.search);

    const taxonId = params.get('taxon');
    if (taxonId) {
      const taxon = this.dataset.taxa.find((t) => t.id === taxonId);
      if (taxon) {
        this.setTaxon(taxon.id);
        this.map.fitTo(this.results);
      }
    }

    if (params.get('trees') === 'every') this.setTreeDisplay('every');

    // A shared tour link opens the tour, and its first stop unless the link
    // names a tree of its own.
    const tourId = params.get('walk') ?? params.get('tour');
    if (tourId) this.startTour(tourId, !params.get('plant'));

    if (params.get('city') === '1' && this.cityTrees.length) {
      $<HTMLInputElement>('#filter-city').checked = true;
      // Opened, so a shared link does not show city trees with the switch
      // that explains them folded out of sight.
      $<HTMLDetailsElement>('#layer-city').open = true;
      this.showCity = true;
      this.renderCityTrees();
    }

    const asked = params.get('plant');
    // A number since changed to match the tree's tag still finds the tree;
    // selecting it puts the current number in the address.
    const plantId = asked && (this.dataset.renumbered?.[asked] ?? asked);
    if (plantId) {
      const plant = this.byId.get(plantId);
      if (plant) {
        // A removed or filtered-out plant must still resolve from its QR code.
        if (plant.status !== 'active') {
          this.filters.includeRemoved = true;
          this.refresh();
        }
        this.select(plant);
      } else {
        this.toast(`No plant with accession “${plantId}” is in the map yet.`);
      }
    }
  }

  /**
   * Narrow the map to one taxon, or lift that, keeping the URL in step so a
   * shared link reproduces the view. Choosing a species replaces whatever was
   * typed: the two are different questions, and leaving an old search in place
   * would silently hide some of the species just asked for.
   */
  private setTaxon(taxonId: string | null): void {
    this.filters.taxon = taxonId;
    if (taxonId !== null) {
      $<HTMLInputElement>('#search').value = '';
      this.filters.q = '';
    }
    this.setUrlParam('taxon', taxonId);
    this.refresh();
  }

  private renderTaxonFilter(): void {
    const id = this.filters.taxon;
    const taxon = id === null ? undefined : this.dataset.taxa.find((t) => t.id === id);
    $('#taxon-filter').hidden = !taxon;
    $('#taxon-filter-name').textContent = taxon?.common ?? '';
    $('#taxon-filter-name').title = taxon?.sci ?? '';
  }

  // ---- events ------------------------------------------------------------

  private bindEvents(): void {
    let searchTimer: number | undefined;
    const search = $<HTMLInputElement>('#search');
    search.addEventListener('input', (e) => {
      const value = (e.target as HTMLInputElement).value;
      clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        this.filters.q = value;
        // Typing is a new question, so it lifts a species chosen by "Show
        // all" — otherwise a search for another tree would find nothing and
        // not say why.
        // A search lifts a tour too: it asks about the whole map.
        if (value.trim() !== '' && this.filters.tour !== null) {
          this.filters.tour = null;
          this.setUrlParam('tour', null);
          this.setUrlParam('walk', null);
        }
        if (value.trim() !== '' && this.filters.taxon !== null) this.setTaxon(null);
        else this.refresh();
      }, 150);
    });

    $('#taxon-filter-clear').addEventListener('click', () => this.setTaxon(null));

    // Enter, or the magnifying glass on a phone's keyboard, means "I have
    // finished typing — show me". On a phone the keyboard covers the results
    // it just produced, so this dismisses it and moves the map to what was
    // found. Without it, a search on a phone is typed blind.
    search.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      // The debounce may not have fired yet, so the filter is applied now
      // rather than showing the previous query's results.
      clearTimeout(searchTimer);
      this.filters.q = search.value;
      if (search.value.trim() !== '' && this.filters.taxon !== null) this.setTaxon(null);
      else this.refresh();
      this.revealResults(this.exactTagMatch(search.value));
    });

    $('#filters').addEventListener('change', (e) => {
      const input = e.target as HTMLInputElement;
      const facet = input.dataset.facet as keyof FilterState | undefined;
      if (facet) {
        const set = this.filters[facet] as Set<string>;
        if (input.checked) set.add(input.value);
        else set.delete(input.value);
        this.refresh();
      }
    });

    $<HTMLSelectElement>('#filter-bloom').addEventListener('change', (e) => {
      const v = (e.target as HTMLSelectElement).value;
      this.filters.bloomMonth = v ? Number(v) : null;
      this.refresh();
    });

    $<HTMLInputElement>('#filter-dbh').addEventListener('input', (e) => {
      const v = Number((e.target as HTMLInputElement).value);
      this.filters.minDbh = v > 0 ? v : null;
      $('#filter-dbh-value').textContent = v > 0 ? `${v}″ and up` : 'Any size';
      this.refresh();
    });

    $<HTMLInputElement>('#filter-dedicated').addEventListener('change', (e) => {
      this.filters.dedicated = (e.target as HTMLInputElement).checked;
      this.refresh();
    });

    $<HTMLInputElement>('#filter-notable').addEventListener('change', (e) => {
      this.filters.notable = (e.target as HTMLInputElement).checked;
      this.refresh();
    });

    $<HTMLInputElement>('#filter-city').addEventListener('change', (e) => {
      this.showCity = (e.target as HTMLInputElement).checked;
      this.renderCityTrees();
      // In the URL, so a link can share the view somebody is actually looking
      // at. Absent means off, which is the default either way.
      this.setUrlParam('city', this.showCity ? '1' : null);
    });

    this.buildCampusToggles();

    // The legend starts open where there is room for it and folded to one
    // line on a phone. Widening the window past the phone layout opens it,
    // since there its summary is hidden and it could not be opened again.
    const phone = window.matchMedia('(max-width: 48rem)');
    const legendBox = $<HTMLDetailsElement>('#legend-box');
    legendBox.open = !phone.matches;
    phone.addEventListener('change', () => { if (!phone.matches) legendBox.open = true; });

    $<HTMLSelectElement>('#color-by').addEventListener('change', (e) => {
      this.colorBy = (e.target as HTMLSelectElement).value as ColorBy;
      // The list of what's in season starts open where there is room for it;
      // on a phone it is one line until tapped, so it doesn't cover the map.
      if (this.colorBy === 'season') {
        $<HTMLDetailsElement>('#season-picks').open = !window.matchMedia('(max-width: 48rem)').matches;
      }
      this.applySeason();
    });

    const step = (by: number) => {
      this.month = ((this.month - 1 + by + 12) % 12) + 1;
      this.applySeason();
    };
    $('#season-prev').addEventListener('click', () => step(-1));
    $('#season-next').addEventListener('click', () => step(1));
    // A species in the list: show just those trees, as "Show all" does.
    $('#season-picks-list').addEventListener('click', (e) => {
      const button = (e.target as Element).closest<HTMLButtonElement>('button[data-taxon]');
      if (!button) return;
      const id = button.dataset.taxon!;
      this.setTaxon(this.filters.taxon === id ? null : id);
      this.map.fitTo(this.results);
    });

    $('.tree-display').addEventListener('click', (e) => {
      const button = (e.target as Element).closest<HTMLButtonElement>('button[data-display]');
      if (button) this.setTreeDisplay(button.dataset.display as TreeDisplay);
    });

    $('#tour-list').addEventListener('click', (e) => {
      const button = (e.target as Element).closest<HTMLButtonElement>('[data-tour]');
      if (!button) return;
      this.startTour(button.dataset.tour!);
      // On a phone the panel is a drawer over the map: get it out of the way.
      document.body.classList.remove('panel-open');
    });
    $('#tour-filter-clear').addEventListener('click', () => this.endTour());
    $('#detail').addEventListener('click', (e) => {
      const go = (e.target as Element).closest<HTMLButtonElement>('[data-tour-go]')?.dataset.tourGo;
      if (!go || !this.selected) return;
      const at = this.tourStopOf(this.selected);
      if (go === 'end') return this.endTour();
      const to = go === 'next' ? at?.next : at?.prev;
      if (to) this.select(to);
    });

    $('#clear-filters').addEventListener('click', () => {
      this.setUrlParam('tour', null);
      this.setUrlParam('walk', null);
      this.filters = emptyFilters();
      this.userPos = null;
      $<HTMLFormElement>('#filters').reset();
      $<HTMLInputElement>('#search').value = '';
      $('#filter-dbh-value').textContent = 'Any size';
      this.setUrlParam('taxon', null);
      this.map.clearFocus();
      this.map.resetView();
      this.refresh();
    });

    $('#results').addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-plant]');
      if (btn) this.select(this.byId.get(btn.dataset.plant!) ?? null);
    });
    // Pointing at a result rings its tree on the map, as selecting it does.
    // A mouse only: a tap is a selection, and on a touch screen a hover ring
    // would stay behind with nothing to take it away.
    const hovered = (e: Event) =>
      this.byId.get((e.target as HTMLElement).closest<HTMLElement>('[data-plant]')?.dataset.plant ?? '') ?? null;
    $('#results').addEventListener('pointerover', (e) => {
      if (e.pointerType === 'mouse') this.map.hover(hovered(e));
    });
    $('#results').addEventListener('pointerleave', () => this.map.hover(null));
    // The same for keyboard users tabbing down the list.
    $('#results').addEventListener('focusin', (e) => this.map.hover(hovered(e)));
    $('#results').addEventListener('focusout', () => this.map.hover(null));

    // A mouse wheel over the photo strip scrolls it sideways, when it has
    // more photos than fit; otherwise the panel scrolls as usual.
    $('#detail').addEventListener('wheel', (e) => {
      const strip = (e.target as HTMLElement).closest<HTMLElement>('.photo-strip');
      if (!strip || strip.scrollWidth <= strip.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const end = strip.scrollWidth - strip.clientWidth;
      if ((e.deltaY < 0 && strip.scrollLeft <= 0) || (e.deltaY > 0 && strip.scrollLeft >= end - 1)) return;
      strip.scrollLeft += e.deltaY;
      e.preventDefault();
    }, { passive: false });

    $('#detail').addEventListener('click', (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
      if (!el) return;
      if (el.dataset.action === 'close-detail') this.select(null);
      if (el.dataset.action === 'same-taxon' && this.selected) {
        this.setTaxon(this.selected.taxon.id);
        this.map.fitTo(this.results);
      }
      if (el.dataset.action === 'share') this.share(el);
      if (el.dataset.action === 'photo') this.openPhoto(el);
      if (el.dataset.action === 'photo-pick') this.pickPhoto(el);
      if (el.dataset.action === 'copy-link') {
        this.closeShareMenu(false);
        navigator.clipboard
          ?.writeText(el.dataset.url!)
          .then(() => this.toast('Link copied to clipboard.'))
          .catch(() => this.toast('Could not copy — select the address bar instead.'));
      }
    });
    // A share page opens in its own tab; the menu has done its job.
    $('#detail').addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('a[data-share]')) this.closeShareMenu(false);
    });
    // The menu closes on a click anywhere else (Escape: the keydown handler below).
    document.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (!t.closest('.share-menu, .detail-share')) this.closeShareMenu(false);
    });


    $('#zoom-results').addEventListener('click', () => this.revealResults(null));

    $('#export-csv').addEventListener('click', () => {
      const blob = new Blob([toCsv(this.results)], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `uvm-trees-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    $('#locate').addEventListener('click', () => this.locate());

    // The site name in the banner: back to the map's starting view, the
    // center and zoom it opens at. Only the view; filters and an open record
    // stay as they are.
    $('#site-name').addEventListener('click', () => this.map.resetView());

    $('#panel-collapse').addEventListener('click', () => this.setPanelCollapsed(true));
    $('#panel-expand').addEventListener('click', () => this.setPanelCollapsed(false));
    if (sessionGet(PANEL_KEY) === 'collapsed') this.setPanelCollapsed(true, false);

    $('#toggle-panel').addEventListener('click', () => {
      document.body.classList.toggle('panel-open');
    });
    // On a phone, touching the map beside the open drawer closes it. On
    // pointerdown rather than click, so it answers the touch at once, drag or
    // tap; the layer only exists while the drawer is open (styles.css).
    $('.panel-scrim').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      document.body.classList.remove('panel-open');
    });

    document.addEventListener('keydown', (e) => {
      // Escape closes the full-size photo or the share menu first, and the
      // record on a further press.
      if (e.key === 'Escape' && document.querySelector('.lightbox')) this.closePhoto();
      else if (e.key === 'Escape' && document.querySelector('.share-menu')) this.closeShareMenu(true);
      else if (e.key === 'Escape' && this.selected) this.select(null);
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        $<HTMLInputElement>('#search').focus();
      }
    });
  }

  /**
   * Folds the left panel down to a sliver, or opens it again, on a wide
   * screen. Remembered for this tab only (sessionStorage): a refresh keeps
   * it, a new tab or visit starts with the panel open.
   */
  private setPanelCollapsed(collapsed: boolean, moveFocus = true): void {
    document.body.classList.toggle('panel-collapsed', collapsed);
    sessionSet(PANEL_KEY, collapsed ? 'collapsed' : null);
    // The map's box changed size without the window doing so; Leaflet only
    // notices the latter.
    requestAnimationFrame(() => this.map.map.invalidateSize());
    if (moveFocus) $<HTMLButtonElement>(collapsed ? '#panel-expand' : '#panel-collapse').focus();
  }

  /**
   * The record's photo at full size, over everything. A tap anywhere or
   * Escape closes it, and focus goes back to the photo that opened it.
   */
  private openPhoto(opener: HTMLElement): void {
    const img = opener.querySelector('img');
    if (!img) return;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo, full size');
    box.innerHTML = `<button type="button" class="lightbox-close" aria-label="Close the photo">&times;</button>`;
    const big = document.createElement('img');
    showFull(big, img);
    big.alt = img.alt;
    box.append(big);
    box.addEventListener('click', () => this.closePhoto());
    this.photoOpener = opener;
    document.body.append(box);
    box.querySelector<HTMLButtonElement>('.lightbox-close')!.focus();
  }

  /** A thumbnail in the photo strip: show that photo, with its date, in the main frame. */
  private pickPhoto(thumb: HTMLElement): void {
    const fig = thumb.closest('.detail-figure');
    const img = fig?.querySelector<HTMLImageElement>('.detail-photo');
    if (!fig || !img) return;
    img.src = thumb.dataset.src!;
    const when = thumb.dataset.when;
    let cap = fig.querySelector('.detail-photo-date');
    if (when) {
      if (!cap) {
        cap = document.createElement('figcaption');
        cap.className = 'detail-photo-date';
        fig.querySelector('.detail-photo-open')!.after(cap);
      }
      cap.textContent = `Photographed ${when}`;
    } else {
      cap?.remove();
    }
    for (const b of fig.querySelectorAll('.photo-strip-shot')) b.setAttribute('aria-pressed', String(b === thumb));
    thumb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }

  private photoOpener: HTMLElement | null = null;

  private closePhoto(): void {
    document.querySelector('.lightbox')?.remove();
    this.photoOpener?.focus();
    this.photoOpener = null;
  }

  private locate(): void {
    if (!navigator.geolocation) return this.toast('This browser cannot share your location.');
    this.toast('Finding you…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        this.userPos = { lat: latitude, lng: longitude };
        this.map.showUserLocation(latitude, longitude, accuracy);
        this.refresh();
        this.toast('Results are now sorted by distance from you.');
      },
      () => this.toast('Location unavailable. Check your browser permissions.'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  /** The address that opens this record, and a line to go with it. */
  private shareOf(plant: Plant): { url: string; title: string; text: string } {
    const url = `${location.origin}${location.pathname}?plant=${encodeURIComponent(plant.id)}`;
    const title = `${plant.taxon.common} (${plant.id})`;
    return { url, title, text: `${plant.taxon.common}, ${plant.taxon.sci}, on the ${this.dataset.config.siteName} map` };
  }

  /**
   * On a phone, the phone's own share screen, which lists the apps its owner
   * actually uses. Elsewhere, or where there is none, our menu.
   */
  private share(button: HTMLElement): void {
    if (!this.selected) return;
    const { url, title, text } = this.shareOf(this.selected);
    if (navigator.share && window.matchMedia('(max-width: 48rem)').matches) {
      // Cancelling the share screen rejects; that is not an error.
      navigator.share({ title, text, url }).catch(() => {});
      return;
    }
    if (document.querySelector('.share-menu')) {
      this.closeShareMenu(true);
      return;
    }
    button.insertAdjacentHTML('afterend', renderShareMenu(url, text));
    button.setAttribute('aria-expanded', 'true');
    document.querySelector<HTMLElement>('.share-menu [role="menuitem"]')?.focus();
  }

  private closeShareMenu(refocus: boolean): void {
    const menu = document.querySelector('.share-menu');
    if (!menu) return;
    menu.remove();
    const button = document.querySelector<HTMLElement>('.detail-share');
    button?.setAttribute('aria-expanded', 'false');
    if (refocus) button?.focus();
  }

  private toast(message: string): void {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('is-visible');
    window.setTimeout(() => el.classList.remove('is-visible'), 4000);
  }
}

function checkbox(facet: string, value: string, label: string): string {
  return `<label>
    <input type="checkbox" data-facet="${escapeHtml(facet)}" value="${escapeHtml(value)}">
    <span class="facet-label">${escapeHtml(label)}</span>
    <span class="facet-count">0</span>
  </label>`;
}

loadData(BASE)
  .then(({ dataset, plants }) => {
    document.body.classList.remove('is-loading');
    new App(dataset, plants);
  })
  .catch((err: Error) => {
    document.body.classList.remove('is-loading');
    document.querySelector('#boot-error')?.removeAttribute('hidden');
    const detail = document.querySelector('#boot-error-detail');
    if (detail) detail.textContent = err.message;
    console.error(err);
  });

const PANEL_KEY = 'uvm-trees.panel';

/** sessionStorage can be missing or refuse (private modes, blocked storage). */
function sessionGet(key: string): string | null {
  try { return sessionStorage.getItem(key); } catch { return null; }
}
function sessionSet(key: string, value: string | null): void {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch { /* nothing to remember it in; it still works for this page */ }
}
