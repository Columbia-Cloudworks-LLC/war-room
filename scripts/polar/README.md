# Polar theaters

`npm run make:polar -- --id <THEATER_ID> <antarctica.osm.pbf>` builds a polar sheet's basemap, terrain and shaded relief
from `scripts/polar/<THEATER_ID>.json`. Two inputs are not in the repository because they are large:

- **OpenStreetMap, Antarctica** (rock outcrops and crevasses): the Geofabrik extract
  https://download.geofabrik.de/antarctica-latest.osm.pbf , saved in `tmp/` (the run of November 2026 used
  `tmp/antarctica-261126.osm.pbf`).
- **REMA, the Reference Elevation Model of Antarctica** (relief): the 500 m filled mosaic, version 2,
  https://data.pgc.umn.edu/elev/dem/setsm/REMA/mosaic/v2.0/500m/rema_mosaic_500m_v2.0_filled_cop30.tar.gz (347 MB);
  unpack `rema_mosaic_500m_v2.0_filled_cop30_dem.tif` into `tmp/rema/`. DEM(s) courtesy of the Polar Geospatial Center
  (Howat and others, 2022, doi:10.7910/DVN/EBW8UC): the chart's legend carries that acknowledgement. Heights are above
  the WGS 84 ellipsoid, some tens of metres below heights above the sea on this side of the continent. South of 88 S
  the mosaic is filled from the Copernicus 30 m model.

Without `rema` in the config the script falls back to the Mapzen terrain tiles, which stop at 85.05 S.
