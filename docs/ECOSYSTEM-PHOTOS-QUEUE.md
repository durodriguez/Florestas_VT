# Ecosystem connections photos: the order

Set 7 December 2026. Work down this list from the top; do not re-rank. The order is the order the text was written in (every species mapped on campus first, then the species not on campus in the order their text was written, then the genus pages with no mapped trees; genus pages that cover mapped trees are in Part 1 beside the species), so the species people meet most get photos first. Delete a line when its photo or photos are in `data/ecology-photos.csv`, in the same commit; the numbers keep the original order.

Rules and workflow: [ECOSYSTEM-CONNECTIONS.md](ECOSYSTEM-CONNECTIONS.md), "Layout and photos". In short: one or two photos per species, each of a partner the text names (an animal, insect or fungus; not the tree), captioned with that name, openly licensed (no ND), clean and natural, checked against its own description. Search through Openverse (`scripts/know-it-by-tools/ovcands.py`); Wikimedia throttles this project. One photo is fine where no honest second exists.

80 species and genus pages already have photos and are not listed. Genus pages may take photos of named species in the genus, as the text names them.


## How a batch is done

Work in batches of about eight, one batch per session: add the photos,
delete their lines here, run `npm run data`, the tests and `npm run build`,
push, and report in plain words what each photo shows and what was skipped
and why. Merge only on the owner's word. The owner's preferences, set while
reviewing the first batches (December 2026):

- **Two photos per species is the aim.** Stopping at one was challenged
  (elm, ash and blue spruce were redone). One is accepted only where the text
  names no second animal, insect or fungus (Norway maple: the owner said leave
  it at one). Look at every heading's text before settling.
- **Never reuse a photo, and avoid repeating the same bird or animal across
  neighbouring species** (two waxwings, a sapsucker twice, a rosy maple moth
  twice were all swapped). Before pushing, check the file for repeated
  `image_url` values and for the same animal on pages that sit close together.
  Pick from the many partners the text names (finches, grosbeaks, owls,
  squirrels, bees, galls and so on), not the first one.
- **Sources:** a mix of iNaturalist, Openverse (Flickr and Commons) and
  Wikimedia Commons, with none preferred (owner, 8 December 2026); the best
  photo wins. Search more than one for each partner and compare. iNaturalist:
  `scripts/know-it-by-tools/cands.py key "Latin name" months` (research grade,
  licenses cc0/by/by-sa/by-nc/by-nc-sa; its pictures download freely).
  Openverse: `ovcands.py` (one search a minute). Commons: gently, one request
  for many files, a pause between requests. Flickr blocks this session's
  downloads of the full photo (HTTP 429), so judge Flickr candidates from the
  preview sheet.
- **Clean frames:** no hands, labels, signatures or watermarks (a photographer's
  credit printed across a squirrel and a corner logo on a beetle were both
  rejected), no feeders or buildings. The photo should show the partner
  the heading's text names; `shows` says honestly what is in it (a nest in a
  cottonwood for a blue spruce page, a mining bee on unnamed flowers).

**Mechanics:** run `npm ci` first in a fresh session. Rows go in
`data/ecology-photos.csv` (heading must match a subhead of that species'
section; side alternates right then left). iNaturalist rows: title
"iNaturalist observation N", page_url the observation, image_url the
`medium` file, license "CC BY-NC 4.0" and so on (CC0 is "CC0 1.0"). Flickr
rows need the photo page URL ending in `/` and a `_z.jpg` image. Then `npm run
data`, `npx vitest run`, `npm run build`, commit, push, report in plain words
(what each photo shows, what was skipped and why).


## Part 1. Species and genus pages mapped on campus (written 5 and 6 December), most trees first (79)

- 35. Three-flower maple, *Acer triflorum* (`acer-triflorum`, 3 on campus) — held in batch 5: its text names no animal, insect or fungus (only unnamed seed-boring insects); the owner to decide
- 36. Katsuratree, *Cercidiphyllum japonicum* (`cercidiphyllum-japonicum`, 3 on campus) — held in batch 5: its text names no animal, insect or fungus (wind-pollinated; only "deer trails" in Hokkaido); the owner to decide
- 41. Callery pear, *Pyrus calleryana* (`pyrus-calleryana`, 3 on campus)
- 42. Cherry, *Prunus sp.* (`prunus-sp`, 3 on campus)
- 43. White fir, *Abies concolor* (`abies-concolor`, 2 on campus)
- 44. Paperbark maple, *Acer griseum* (`acer-griseum`, 2 on campus)
- 45. Common boxwood, *Buxus sempervirens* (`buxus-sempervirens`, 2 on campus)
- 46. Yellowwood, *Cladrastis kentukea* (`cladrastis-kentukea`, 2 on campus)
- 47. Four-winged silverbell, *Halesia tetraptera* (`halesia-tetraptera`, 2 on campus)
- 48. Amur corktree, *Phellodendron amurense* (`phellodendron-amurense`, 2 on campus)
- 49. European mountain ash, *Sorbus aucuparia* (`sorbus-aucuparia`, 2 on campus)
- 50. Japanese stewartia, *Stewartia pseudocamellia* (`stewartia-pseudocamellia`, 2 on campus)
- 51. Common lilac, *Syringa vulgaris* (`syringa-vulgaris`, 2 on campus)
- 52. Willow, *Salix sp.* (`salix-sp`, 2 on campus)
- 53. Mulberry, *Morus sp.* (`morus-sp`, 2 on campus)
- 54. Spirea, *Spiraea sp.* (`spiraea-sp`, 2 on campus)
- 55. Nordmann fir, *Abies nordmanniana* (`abies-nordmanniana`, 1 on campus)
- 56. Japanese maple, *Acer palmatum* (`acer-palmatum`, 1 on campus)
- 57. European hornbeam, *Carpinus betulus* (`carpinus-betulus`, 1 on campus)
- 58. Hinoki falsecypress, *Chamaecyparis obtusa* (`chamaecyparis-obtusa`, 1 on campus)
- 59. Turkish filbert, *Corylus colurna* (`corylus-colurna`, 1 on campus)
- 60. Tom Thumb cotoneaster, *Cotoneaster 'Tom Thumb'* (`cotoneaster-tom-thumb`, 1 on campus)
- 61. Russian olive, *Elaeagnus angustifolia* (`elaeagnus-angustifolia`, 1 on campus)
- 62. English ivy, *Hedera helix* (`hedera-helix`, 1 on campus)
- 63. Seven-son flower, *Heptacodium miconioides* (`heptacodium-miconioides`, 1 on campus)
- 64. Beautybush, *Kolkwitzia amabilis* (`kolkwitzia-amabilis`, 1 on campus)
- 65. Amur maackia, *Maackia amurensis* (`maackia-amurensis`, 1 on campus)
- 66. Bigleaf magnolia, *Magnolia macrophylla* (`magnolia-macrophylla`, 1 on campus)
- 67. Sweetbay magnolia, *Magnolia virginiana* (`magnolia-virginiana`, 1 on campus)
- 68. White mulberry, *Morus alba* (`morus-alba`, 1 on campus)
- 69. Japanese fiber banana, *Musa basjoo* (`musa-basjoo`, 1 on campus)
- 70. Japanese pieris, *Pieris japonica* (`pieris-japonica`, 1 on campus)
- 71. Snow Fountains weeping cherry, *Prunus 'Snofozam'* (`prunus-snofozam`, 1 on campus)
- 72. Purpleleaf sand cherry, *Prunus x cistena* (`prunus-x-cistena`, 1 on campus)
- 73. Wafer ash, *Ptelea trifoliata* (`ptelea-trifoliata`, 1 on campus)
- 74. Buckthorn, *Rhamnus sp.* (`rhamnus-sp`, 1 on campus)
- 75. Midland hawthorn, *Crataegus laevigata* (`crataegus-laevigata`, 0 on campus)
- 76. Common honeylocust, *Gleditsia triacanthos* (`gleditsia-triacanthos`, 0 on campus)
- 77. Sour cherry, *Prunus cerasus* (`prunus-cerasus`, 0 on campus)
- 78. Peking willow, *Salix matsudana* (`salix-matsudana`, 0 on campus)
- 79. Scotch elm, *Ulmus glabra* (`ulmus-glabra`, 0 on campus)

## Part 2. The last six campus species (written 5 December) (6)

- 80. English oak, *Quercus robur* (`quercus-robur`, 4 on campus)
- 81. Shingle oak, *Quercus imbricaria* (`quercus-imbricaria`, 4 on campus)
- 82. Northern pin oak, *Quercus ellipsoidalis* (`quercus-ellipsoidalis`, 1 on campus)
- 83. Swamp chestnut oak, *Quercus michauxii* (`quercus-michauxii`, 1 on campus)
- 84. Alaska cedar, *Callitropsis nootkatensis* (`callitropsis-nootkatensis`, 1 on campus)
- 85. Corneliancherry dogwood, *Cornus mas* (`cornus-mas`, 1 on campus)

## Part 3. Eight natives not on campus (written 5 December) (8)

- 86. American elm, *Ulmus americana* (`ulmus-americana`)
- 87. White ash, *Fraxinus americana* (`fraxinus-americana`)
- 88. Quaking aspen, *Populus tremuloides* (`populus-tremuloides`)
- 89. Shagbark hickory, *Carya ovata* (`carya-ovata`)
- 90. Eastern redcedar, *Juniperus virginiana* (`juniperus-virginiana`)
- 91. Allegheny serviceberry, *Amelanchier laevis* (`amelanchier-laevis`)
- 92. Staghorn sumac, *Rhus typhina* (`rhus-typhina`)
- 93. Highbush blueberry, *Vaccinium corymbosum* (`vaccinium-corymbosum`)

## Part 4. Species not on campus, in the order their text was written (195)

- 94. Mockernut hickory, *Carya tomentosa* (`carya-tomentosa`)
- 95. Redosier dogwood, *Cornus sericea* (`cornus-sericea`)
- 96. Winterberry, *Ilex verticillata* (`ilex-verticillata`)
- 97. American elderberry, *Sambucus canadensis* (`sambucus-canadensis`)
- 98. Chokecherry, *Prunus virginiana* (`prunus-virginiana`)
- 99. Black oak, *Quercus velutina* (`quercus-velutina`)
- 100. Scarlet oak, *Quercus coccinea* (`quercus-coccinea`)
- 101. Chestnut oak, *Quercus montana* (`quercus-montana`)
- 102. Red spruce, *Picea rubens* (`picea-rubens`)
- 103. Tamarack, *Larix laricina* (`larix-laricina`)
- 104. Slippery elm, *Ulmus rubra* (`ulmus-rubra`)
- 105. Eastern cottonwood, *Populus deltoides* (`populus-deltoides`)
- 106. Black willow, *Salix nigra* (`salix-nigra`)
- 107. Virginia creeper, *Parthenocissus quinquefolia* (`parthenocissus-quinquefolia`)
- 108. Butternut, *Juglans cinerea* (`juglans-cinerea`)
- 109. Bitternut hickory, *Carya cordiformis* (`carya-cordiformis`)
- 110. Pignut hickory, *Carya glabra* (`carya-glabra`)
- 111. Nannyberry, *Viburnum lentago* (`viburnum-lentago`)
- 112. Arrowwood viburnum, *Viburnum dentatum* (`viburnum-dentatum`)
- 113. Ninebark, *Physocarpus opulifolius* (`physocarpus-opulifolius`)
- 114. Gray dogwood, *Cornus racemosa* (`cornus-racemosa`)
- 115. Downy serviceberry, *Amelanchier arborea* (`amelanchier-arborea`)
- 116. Shadblow serviceberry, *Amelanchier canadensis* (`amelanchier-canadensis`)
- 117. Black chokeberry, *Aronia melanocarpa* (`aronia-melanocarpa`)
- 118. Buttonbush, *Cephalanthus occidentalis* (`cephalanthus-occidentalis`)
- 119. Pitch pine, *Pinus rigida* (`pinus-rigida`)
- 120. Black maple, *Acer nigrum* (`acer-nigrum`)
- 121. Pin cherry, *Prunus pensylvanica* (`prunus-pennsylvanica`)
- 122. American plum, *Prunus americana* (`prunus-americana`)
- 123. Chinkapin oak, *Quercus muehlenbergii* (`quercus-muehlenbergii`)
- 124. Red mulberry, *Morus rubra* (`morus-rubra`)
- 125. Balsam poplar, *Populus balsamifera* (`populus-balsamifera`)
- 126. Common juniper, *Juniperus communis* (`juniperus-communis`)
- 127. American bladdernut, *Staphylea trifolia* (`staphylea-trifolia`)
- 128. Fragrant sumac, *Rhus aromatica* (`rhus-aromatica`)
- 129. Bush honeysuckle, *Diervilla lonicera* (`diervilla-lonicera`)
- 130. Creeping juniper, *Juniperus horizontalis* (`juniperus-horizontalis`)
- 131. Christmas fern, *Polystichum acrostichoides* (`polystichum-acrostichoides`)
- 132. Lady fern, *Athyrium filix-femina* (`athyrium-filix-femina`)
- 133. Northern maidenhair fern, *Adiantum pedatum* (`adiantum-pedatum`)
- 134. New York fern, *Amauropelta noveboracensis* (`amauropelta-noveboracensis`)
- 135. Cockspur hawthorn, *Crataegus crus-galli* (`crataegus-crus-galli`)
- 136. Apple serviceberry, *Amelanchier x grandiflora* (`amelanchier-x-grandiflora`)
- 137. Japanese barberry, *Berberis thunbergii* (`berberis-thunbergii`)
- 138. Burning bush, *Euonymus alatus* (`euonymus-alatus`)
- 139. Tree of heaven, *Ailanthus altissima* (`ailanthus-altissima`)
- 140. Multiflora rose, *Rosa multiflora* (`rosa-multiflora`)
- 141. Amur honeysuckle, *Lonicera maackii* (`lonicera-maackii`)
- 142. Siberian elm, *Ulmus pumila* (`ulmus-pumila`)
- 143. White poplar, *Populus alba* (`populus-alba`)
- 144. Amur maple, *Acer ginnala* (`acer-ginnala`)
- 145. Pawpaw, *Asimina triloba* (`asimina-triloba`)
- 146. Persimmon, *Diospyros virginiana* (`diospyros-virginiana`)
- 147. Sourwood, *Oxydendrum arboreum* (`oxydendrum-arboreum`)
- 148. Southern magnolia, *Magnolia grandiflora* (`magnolia-grandiflora`)
- 149. Cucumbertree magnolia, *Magnolia acuminata* (`magnolia-acuminata`)
- 150. Umbrella magnolia, *Magnolia tripetala* (`magnolia-tripetala`)
- 151. Willow oak, *Quercus phellos* (`quercus-phellos`)
- 152. Shumard oak, *Quercus shumardii* (`quercus-shumardii`)
- 153. Post oak, *Quercus stellata* (`quercus-stellata`)
- 154. Overcup oak, *Quercus lyrata* (`quercus-lyrata`)
- 155. Laurel oak, *Quercus hemisphaerica* (`quercus-hemisphaerica`)
- 156. Ohio buckeye, *Aesculus glabra* (`aesculus-glabra`)
- 157. Yellow buckeye, *Aesculus flava* (`aesculus-flava`)
- 158. Red buckeye, *Aesculus pavia* (`aesculus-pavia`)
- 159. Bottlebrush buckeye, *Aesculus parviflora* (`aesculus-parviflora`)
- 160. American holly, *Ilex opaca* (`ilex-opaca`)
- 161. Inkberry, *Ilex glabra* (`ilex-glabra`)
- 162. Smooth hydrangea, *Hydrangea arborescens* (`hydrangea-arborescens`)
- 163. Oakleaf hydrangea, *Hydrangea quercifolia* (`hydrangea-quercifolia`)
- 164. Carolina allspice, *Calycanthus floridus* (`calycanthus-floridus`)
- 165. Virginia sweetspire, *Itea virginica* (`itea-virginica`)
- 166. Dwarf fothergilla, *Fothergilla gardenii* (`fothergilla-gardenii`)
- 167. Large fothergilla, *Fothergilla major* (`fothergilla-major`)
- 168. Blackhaw, *Viburnum prunifolium* (`viburnum-prunifolium`)
- 169. Catawba rhododendron, *Rhododendron catawbiense* (`rhododendron-catawbiense`)
- 170. Devil's walkingstick, *Aralia spinosa* (`aralia-spinosa`)
- 171. Sweet crabapple, *Malus coronaria* (`malus-coronaria`)
- 172. Southern catalpa, *Catalpa bignonioides* (`catalpa-bignonioides`)
- 173. Sugarberry, *Celtis laevigata* (`celtis-laevigata`)
- 174. Pecan, *Carya illinoinensis* (`carya-illinoinensis`)
- 175. Shellbark hickory, *Carya laciniosa* (`carya-laciniosa`)
- 176. American smoketree, *Cotinus obovatus* (`cotinus-obovatus`)
- 177. Green hawthorn, *Crataegus viridis* (`crataegus-viridis`)
- 178. Blue ash, *Fraxinus quadrangulata* (`fraxinus-quadrangulata`)
- 179. Atlantic white cedar, *Chamaecyparis thyoides* (`chamaecyparis-thyoides`)
- 180. Pond cypress, *Taxodium ascendens* (`taxodium-ascendens`)
- 181. Rocky Mountain juniper, *Juniperus scopulorum* (`juniperus-scopulorum`)
- 182. Limber pine, *Pinus flexilis* (`pinus-flexilis`)
- 183. Fraser fir, *Abies fraseri* (`abies-fraseri`)
- 184. Grand fir, *Abies grandis* (`abies-grandis`)
- 185. Coast redwood, *Sequoia sempervirens* (`sequoia-sempervirens`)
- 186. Giant sequoia, *Sequoiadendron giganteum* (`sequoiadendron-giganteum`)
- 187. Osage orange, *Maclura pomifera* (`maclura-pomifera`)
- 188. London planetree, *Platanus x acerifolia* (`platanus-x-acerifolia`)
- 189. Yoshino cherry, *Prunus x yedoensis* (`prunus-x-yedoensis`)
- 190. Saucer magnolia, *Magnolia x soulangiana* (`magnolia-x-soulangiana`)
- 191. Loebner magnolia, *Magnolia x loebneri* (`magnolia-x-loebneri`)
- 192. Red horsechestnut, *Aesculus x carnea* (`aesculus-x-carnea`)
- 193. Arnold horsechestnut, *Aesculus x arnoldiana* (`aesculus-x-arnoldiana`)
- 194. Hybrid witchhazel, *Hamamelis x intermedia* (`hamamelis-x-intermedia`)
- 195. Blue holly, *Ilex x meserveae* (`ilex-x-meserveae`)
- 196. European linden, *Tilia x europaea* (`tilia-x-europaea`)
- 197. Spaeth alder, *Alnus x spaethii* (`alnus-x-spaethii`)
- 198. Crimson Spire oak, *Quercus x bimundorum* (`quercus-x-bimundorum`)
- 199. Ware oak, *Quercus x warei* (`quercus-x-warei`)
- 200. Swedish whitebeam, *Sorbus x hybrida* (`sorbus-x-hybrida`)
- 201. Oakleaf mountain ash, *Sorbus x thuringiaca* (`sorbus-x-thuringiaca`)
- 202. Weeping willow, *Salix babylonica* (`salix-babylonica`)
- 203. White willow, *Salix alba* (`salix-alba`)
- 204. Flowering cherry, *Prunus serrulata* (`prunus-serrulata`)
- 205. Weeping cherry, *Prunus subhirtella* (`prunus-subhirtella`)
- 206. Peach, *Prunus persica* (`prunus-persica`)
- 207. Common pear, *Pyrus communis* (`pyrus-communis`)
- 208. English walnut, *Juglans regia* (`juglans-regia`)
- 209. European ash, *Fraxinus excelsior* (`fraxinus-excelsior`)
- 210. Sycamore maple, *Acer pseudoplatanus* (`acer-pseudoplatanus`)
- 211. Common larch, *Larix decidua* (`larix-decidua`)
- 212. English yew, *Taxus baccata* (`taxus-baccata`)
- 213. Panicle hydrangea, *Hydrangea paniculata* (`hydrangea-paniculata`)
- 214. Japanese spirea, *Spiraea japonica* (`spiraea-japonica`)
- 215. Cedar of Lebanon, *Cedrus libani* (`cedrus-libani`)
- 216. Atlas cedar, *Cedrus atlantica* (`cedrus-atlantica`)
- 217. Japanese cedar, *Cryptomeria japonica* (`cryptomeria-japonica`)
- 218. Sawara falsecypress, *Chamaecyparis pisifera* (`chamaecyparis-pisifera`)
- 219. Serbian spruce, *Picea omorika* (`picea-omorika`)
- 220. Oriental spruce, *Picea orientalis* (`picea-orientalis`)
- 221. Mugo pine, *Pinus mugo* (`pinus-mugo`)
- 222. Swiss stone pine, *Pinus cembra* (`pinus-cembra`)
- 223. Japanese white pine, *Pinus parviflora* (`pinus-parviflora`)
- 224. Lacebark pine, *Pinus bungeana* (`pinus-bungeana`)
- 225. Bosnian pine, *Pinus heldreichii* (`pinus-heldreichii`)
- 226. Wintercreeper, *Euonymus fortunei* (`euonymus-fortunei`)
- 227. Boston ivy, *Parthenocissus tricuspidata* (`parthenocissus-tricuspidata`)
- 228. Old-fashioned weigela, *Weigela florida* (`weigela-florida`)
- 229. Common privet, *Ligustrum vulgare* (`ligustrum-vulgare`)
- 230. Japanese kerria, *Kerria japonica* (`kerria-japonica`)
- 231. Chinese chestnut, *Castanea mollissima* (`castanea-mollissima`)
- 232. Goldenrain tree, *Koelreuteria paniculata* (`koelreuteria-paniculata`)
- 233. Japanese pagoda tree, *Styphnolobium japonicum* (`styphnolobium-japonicum`)
- 234. Persian ironwood, *Parrotia persica* (`parrotia-persica`)
- 235. Hardy rubber tree, *Eucommia ulmoides* (`eucommia-ulmoides`)
- 236. Lacebark elm, *Ulmus parvifolia* (`ulmus-parvifolia`)
- 237. Japanese elm, *Ulmus davidiana var. japonica* (`ulmus-davidiana-japonica`)
- 238. Bigleaf linden, *Tilia platyphyllos* (`tilia-platyphyllos`)
- 239. Mongolian linden, *Tilia mongolica* (`tilia-mongolica`)
- 240. Mimosa, *Albizia julibrissin* (`albizia-julibrissin`)
- 241. Black alder, *Alnus glutinosa* (`alnus-glutinosa`)
- 242. Manchurian alder, *Alnus hirsuta* (`alnus-hirsuta`)
- 243. Tatarian maple, *Acer tataricum* (`acer-tataricum`)
- 244. Trident maple, *Acer buergerianum* (`acer-buergeranum`)
- 245. Shantung maple, *Acer truncatum* (`acer-truncatum`)
- 246. Miyabe maple, *Acer miyabei* (`acer-miyabei`)
- 247. Korean maple, *Acer pseudosieboldianum* (`acer-pseudosieboldianum`)
- 248. Japanese angelica tree, *Aralia elata* (`aralia-elata`)
- 249. Siberian peashrub, *Caragana arborescens* (`caragana-arborescens`)
- 250. Chinese redbud, *Cercis chinensis* (`cercis-chinensis`)
- 251. Chinese fringetree, *Chionanthus retusus* (`chionanthus-retusus`)
- 252. Japanese clethra, *Clethra barbinervis* (`clethra-barbinervis`)
- 253. Japanese cornel, *Cornus officinalis* (`cornus-officinalis`)
- 254. Contorted hazelnut, *Corylus avellana* (`corylus-avellana`)
- 255. Creeping cotoneaster, *Cotoneaster adpressus* (`cotoneaster-adpressus`)
- 256. Russian hawthorn, *Crataegus ambigua* (`crataegus-ambigua`)
- 257. Chinese juniper, *Juniperus chinensis* (`juniperus-chinensis`)
- 258. Star magnolia, *Magnolia stellata* (`magnolia-stellata`)
- 259. Japanese flowering crabapple, *Malus floribunda* (`malus-floribunda`)
- 260. Sargent crabapple, *Malus sargentii* (`malus-sargentii`)
- 261. Korean sun pear, *Pyrus fauriei* (`pyrus-fauriei`)
- 262. Purple leaf plum, *Prunus cerasifera* (`prunus-cerasifera`)
- 263. Amur chokecherry, *Prunus maackii* (`prunus-maackii`)
- 264. European bird cherry, *Prunus padus* (`prunus-padus`)
- 265. Sawtooth oak, *Quercus acutissima* (`quercus-acutissima`)
- 266. Ghost bramble, *Rubus thibetanus* (`rubus-thibetanus`)
- 267. Japanese snowbell, *Styrax japonicus* (`styrax-japonicus`)
- 268. Peking lilac, *Syringa pekinensis* (`syringa-pekinensis`)
- 269. Siberian iris, *Iris sibirica* (`iris-sibirica`)
- 270. Swedish whitebeam, *Scandosorbus intermedia* (`scandosorbus-intermedia`)
- 271. Speckled alder, *Alnus incana subsp. rugosa* (`alnus-incana-rugosa`)
- 272. Royal Frost birch, *Betula 'Penci 2'* (`betula-penci-2`)
- 273. Verdant Hills boxwood, *Buxus 'Verdant Hills'* (`buxus-verdant-hills`)
- 274. Karl Foerster feather reed grass, *Calamagrostis x acutiflora 'Karl Foerster'* (`calamagrostis-x-acutiflora-karl-foerster`)
- 275. Brilliance autumn fern, *Dryopteris erythrosora 'Brilliance'* (`dryopteris-erythrosora-brilliance`)
- 276. Show Off forsythia, *Forsythia x intermedia 'Mindor'* (`forsythia-x-intermedia-mindor`)
- 277. Blue Chiffon rose of Sharon, *Hibiscus syriacus 'Notwoodthree'* (`hibiscus-syriacus-notwoodthree`)
- 278. White Chiffon rose of Sharon, *Hibiscus syriacus 'Notwoodtwo'* (`hibiscus-syriacus-notwoodtwo`)
- 279. Adagio maiden grass, *Miscanthus sinensis 'Adagio'* (`miscanthus-sinensis-adagio`)
- 280. Gracillimus maiden grass, *Miscanthus sinensis 'Gracillimus'* (`miscanthus-sinensis-gracillimus`)
- 281. Dwarf Everbearing black mulberry, *Morus nigra 'Dwarf Everbearing'* (`morus-nigra-dwarf-everbearing`)
- 282. Brouwer's Beauty andromeda, *Pieris 'Brouwer's Beauty'* (`pieris-brouwers-beauty`)
- 283. Heritage oak, *Quercus x macdanielii 'Clemons'* (`quercus-x-macdanielii-clemons`)
- 284. Fall Gold raspberry, *Rubus idaeus 'Fall Gold'* (`rubus-idaeus-fall-gold`)
- 285. Triple Crown thornless blackberry, *Rubus 'Triple Crown'* (`rubus-triple-crown`)
- 286. Miss Kim lilac, *Syringa pubescens subsp. patula 'Miss Kim'* (`syringa-pubescens-patula-miss-kim`)
- 287. Harvest Gold linden, *Tilia 'Harvest Gold'* (`tilia-x-mongolica`)
- 288. Mariesii doublefile viburnum, *Viburnum plicatum f. tomentosum 'Mariesii'* (`viburnum-plicatum-tomentosum-mariesii`)



## Part 5. Genus pages with no trees mapped on campus (11)

- 289. Maple, *Acer sp.* (`acer-sp`)
- 290. Spruce, *Picea sp.* (`picea-sp`)
- 291. Dogwood, *Cornus sp.* (`cornus-sp`)
- 292. Juniper, *Juniperus sp.* (`juniperus-sp`)
- 293. Yew, *Taxus sp.* (`taxus-sp`)
- 294. Pear, *Pyrus sp.* (`pyrus-sp`)
- 295. Rhododendron, *Rhododendron sp.* (`rhododendron-sp`)
- 296. Hybrid paperbark maple, *Acer griseum x maximowiczianum* (`acer-griseum-x-maximowiczianum`)
- 297. Lilac, *Syringa sp.* (`syringa-sp`)
- 298. Forsythia, *Forsythia sp.* (`forsythia-sp`)
- 299. Iris, *Iris sp.* (`iris-sp`)
