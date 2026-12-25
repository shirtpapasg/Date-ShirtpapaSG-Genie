# sau/geo_shared: maps any episode can use

- `singapore_detailed.json`: Singapore and the land around it, as GeoJSON in longitude and latitude (WGS 84). Features: `Singapore`
  (role `main`; the main island and the offshore islands: Sentosa, Jurong Island, Pulau Ubin, Pulau Tekong, the Southern Islands),
  `Malaysia (Johor)` and `Indonesia (Riau Islands)` (role `neighbour`, land only), and label points (role `label`) for Singapore,
  Sentosa, Jurong Island, Pulau Ubin and Pulau Tekong.
  Source: Singapore from URA's Master Plan 2019 Subzone Boundary (No Sea), data.gov.sg dataset d_8594ae9ff96d0c708bc2af633048edfb,
  Singapore Open Data Licence v1.0 ("Contains information from Master Plan 2019 Subzone Boundary (No Sea) accessed on 18 Dec 2026 from
  data.gov.sg"); the neighbouring land from the OpenStreetMap coastline, (c) OpenStreetMap contributors, ODbL. Put both credits in the
  description of any video that shows this map. Made by `make_singapore.py` (it says how to download the three inputs; needs shapely).
  First used by EP24 (`ep24/geo24_sg.py` projects it into `GEO24.SG`).
