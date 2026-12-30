# Sources of the city packs

Built by `pipeline/build.py` and `pipeline/world.py`. Triangles count blocks and card layers. Sizes are bytes. Compressed is gzip level 9 of the block file plus the water file.

| Pack | Window, km | Source outlines | Blocks | Triangles | Block file | Water file | Compressed | Credits |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| boston | 18.6 x 24.8 | 308,496 | 6,453 | 73,952 | 133,439 | 121,970 | 135,342 | boston, massgis, usgs, census, overture, osm |
| worcester | 4 x 3 | 7,330 | 2,931 | 50,254 | 56,182 | 2,253 | 44,840 | massgis, usgs, overture, osm |
| newyork | 48.4 x 48 | 1,077,995 | 5,824 | 75,788 | 131,579 | 146,552 | 150,530 | nyc, census, overture, osm |
| edmonton | 4.5 x 3.6 | 7,094 | 2,246 | 42,482 | 45,049 | 2,504 | 35,193 | edmonton, overture, osm |
| singapore | 1.5 x 1.5 | 886 | 250 | 5,787 | 5,727 | 473 | 4,909 | overture, google, osm |
| pittsburgh | 1.5 x 1.5 | 531 | 362 | 6,788 | 7,388 | 823 | 6,513 | overture, usgs, osm |
| lab | 1.5 x 1.5 | 712 | 616 | 7,051 | 9,089 | 1,601 | 7,066 | overture, usgs, osm |
| seattle | 8 x 9 | 45,942 | 3,358 | 36,249 | 56,276 | 13,243 | 46,266 | seattle, usgs, census, overture, osm |

## Two levels

Boston metro, New York City and Seattle are packs of two levels. The table above counts the board, which is merged masses. The tiles take their place close up, about one square kilometre at a time. tiles are single buildings, rows join close neighbours, and strips join a row and its yards.

| Pack | Grade | Files | Triangles in the smallest and largest | All files, bytes | Compressed |
| --- | --- | --- | --- | --- | --- |
| boston | tiles | 374 | 10 to 18,942 | 4,213,218 | 2,876,760 |
| boston | rows | 372 | 83 to 3,195 | 941,898 | 771,362 |
| boston | strips | 372 | 53 to 1,497 | 462,008 | 421,389 |
| newyork | tiles | 769 | 10 to 18,421 | 6,701,102 | 4,704,569 |
| newyork | rows | 768 | 13 to 3,200 | 2,102,529 | 1,710,582 |
| newyork | strips | 768 | 10 to 1,500 | 993,551 | 889,251 |
| seattle | tiles | 9 | 1,383 to 13,924 | 74,586 | 54,507 |

The world outline has 50 rings and 2,783 points in 41,851 bytes.

Source outlines are the building outlines read inside the window.

## Credit lines

| Id | Used for | Line to show | Licence | Link |
| --- | --- | --- | --- | --- |
| massgis | building outlines, boston metro and worcester | MassGIS (Bureau of Geographic Information), Commonwealth of Massachusetts EOTSS | public record | https://www.arcgis.com/home/item.html?id=bc057a0853b54ebd8df5c00657fffcba |
| usgs | lidar heights | Data available from U.S. Geological Survey, National Geospatial Program. | public domain | https://registry.opendata.aws/usgs-lidar/ |
| nyc | building outlines and heights, new york | Building footprints: NYC Office of Technology and Innovation, read 2026-12-24. Merged and simplified here. | NYC Open Data, no licence required, Terms of Use of NYC.gov | https://data.cityofnewyork.us/d/5zhs-2jue |
| boston | roof parts and heights, city of boston | Boston Building Roofprints: Boston Planning Department, City of Boston | Open Data Commons PDDL | https://data.boston.gov/dataset/boston-buildings-with-roof-breaks |
| seattle | building outlines, seattle | Building Outlines 2023: City of Seattle, Enterprise Data. Merged and simplified here. | City of Seattle Open Data Terms of Use, no attribution required, no warranty | https://www.arcgis.com/home/item.html?id=1ea2f226716e417e8a554476f4337c51 |
| census | where the blocks of boston metro, new york and seattle are cut | U.S. Census Bureau, TIGER/Line 2020 blocks | public domain | https://www2.census.gov/geo/tiger/TIGER2020PL/ |
| edmonton | building outlines and heights, edmonton | Contains data from the City of Edmonton | City of Edmonton Open Data Terms of Use 2.1 | https://www.edmonton.ca/sites/default/files/public-files/assets/Web-version2.1-OpenDataAgreement.pdf |
| overture | water, and the outlines of pittsburgh, valparaiso and singapore | © OpenStreetMap contributors, Overture Maps Foundation | Open Database License 1.0 | https://docs.overturemaps.org/attribution/ |
| google | height estimates, singapore | Google Open Buildings 2.5D Temporal | CC BY 4.0 | https://sites.research.google/gr/open-buildings/temporal |
| naturalearth | world outline | Made with Natural Earth. | public domain | https://www.naturalearthdata.com/ |
| osm | coordinates of places and bridge ends | © OpenStreetMap contributors | Open Database License 1.0 | https://www.openstreetmap.org/copyright |

## Rules

The water of every city comes from OpenStreetMap through Overture. It sits in its own file under the Open Database License. The bridge ends come from OpenStreetMap too.

The block files of Singapore, Pittsburgh and the laboratory plinth are made from Overture outlines, so they are also under the Open Database License.

## For a lawyer to read

1. New York. The city's Administrative Code section 23-502(d) says public data sets are available without a registration or licence requirement, and lets the city ask a third party that republishes data to name the source and version and to describe changes. Section 23-504 gives no warranty. The city's open data FAQ says there are no restrictions on the use of open data. The NYC.gov Terms of Use cover the website and do not name open data.

2. Open Database License. A database made from this data must be shared under the same licence. The water files, the bridge ends and the outlines of three cities fall under it.

3. Massachusetts. The state calls the building layer public record. It gives no named licence.

4. Seattle. The terms of use of the city's open data site ask for no attribution and give no warranty. They forbid the commercial use of lists of persons, and there are none in the outlines. They name no licence. The page of the outlines itself has only the words on warranty.
