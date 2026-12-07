// EDIT THIS FILE to change the text on your website.
// Anything written in [square brackets] is a placeholder.

const SITE = {
  name: "Tumaris Ramanova",
  photo: "images/profile.jpg",
  email: "tumarisramanovaaa@gmail.com",
  github: "https://github.com/tumarisramanova",
  linkedin: "https://www.linkedin.com/in/tumaris-ramanova",
  cv: "",         // e.g. "files/cv.pdf"

  about: [
    "Currently, I am pursuing my Master's degree in Applied Geoinformatics at the University of Salzburg, Austria.",
    "Throughout my academic journey, I have had the opportunity to contribute to several geospatial projects in Uzbekistan.",
    "Previously, I worked as a GIS Data Analyst at the National Statistics Committee of Uzbekistan, where I contributed to the development of a modern GIS platform supporting population and agricultural census activities. I also had the opportunity to work with Rahmanov Partners LLC, contributing to the modernization of the Suenli Irrigation System in Karakalpakstan.",
    "My academic and research experience has primarily focused on applying GIS and Remote Sensing technologies to monitor environmental changes, analyze spatial patterns, and generate insights from geospatial data."
  ],
  interests: [
    "Digital Earth and Big Earth Data",
    "GeoAI",
    "Spatial Data Science and Geospatial Modeling",
    "Environmental Monitoring",
    "Urban Dynamics"
  ],
  experience: [
    {
      "title": "GIS Data Analyst",
      "place": "National Statistics Committee of Uzbekistan",
      "years": "November 2025 — March 2026",
      "points": [
        "Worked on the development of a modern GIS platform for population and agricultural census activities in Uzbekistan.",
        "Developed a 3D monitoring model and evaluated positional accuracy of collected geospatial data.",
        "Calculated NDVI indices from Sentinel imagery and compared results with agricultural layers.",
        "Identified unregistered crop areas and produced thematic GIS maps for decision-making."
      ],
      "tools": [
        "ArcGIS Pro",
        "QGIS",
        "Sentinel-2",
        "NDVI",
        "GIS Analysis"
      ]
    },
    {
      "title": "GIS Specialist",
      "place": "Rahmanov Partners LLC",
      "years": "September 2025 — April 2026",
      "points": [
        "Contributed to the modernization of the Suenli Irrigation System in Karakalpakstan.",
        "Created and analyzed settlement and canal vector datasets.",
        "Worked on the ForestWatch Project for restoration of degraded lands in the Lower Aral Sea region.",
        "Developed high-resolution geospatial databases and interactive web mapping solutions."
      ],
      "tools": [
        "ArcGIS",
        "Remote Sensing",
        "Web GIS",
        "Vector Analysis"
      ]
    },
    {
      "title": "GIS & Remote Sensing Intern",
      "place": "Uzcosmos Agency",
      "years": "August 2025 — September 2025",
      "points": [
        "Worked on evapotranspiration analysis using satellite data.",
        "Performed space monitoring and geospatial analysis using ArcGIS Pro.",
        "Processed satellite imagery and gained hands-on experience in Earth Observation workflows."
      ],
      "tools": [
        "ArcGIS Pro",
        "Remote Sensing",
        "Earth Observation",
        "Satellite Imagery"
      ]
    }
  ],
  education: [
    {
      "title": "Master's degree in Applied Geoinformatics",
      "place": "University of Salzburg",
      "years": "2026 — 2028"
    },
    {
      "title": "Exchange Student",
      "place": "Pavol Jozef Šafárik University in Košice, Slovakia",
      "years": "01/02/2025 — 02/06/2025"
    },
    {
      "title": "Exchange Student · Erasmus+ Credit Mobility",
      "place": "Paris Lodron University of Salzburg, Austria",
      "years": "16/02/2024 — 15/07/2024"
    },
    {
      "title": "Bachelor's degree in Geographical Information Systems",
      "place": "National University of Uzbekistan",
      "years": "2021 — 2025"
    }
  ],
  skills: [
    "ArcGIS",
    "QGIS",
    "Python",
    "Google Earth Engine",
    "eCognition",
    "SNAP"
  ],

  // PROJECTS
  // "external" = the card opens that website directly.
  // Without "external", the card opens its own project page.
  projects: [
    {
      id: "melting-memories",
      title: "Melting Memories",
      tag: "Cartographic Design · Group project",
      summary: "The retreat of the Hallstatt Glacier from 1856 to 2023, told as an ArcGIS StoryMap.",
      image: "images/melting-memories.jpg",  // cover picture
      external: "https://storymaps.arcgis.com/stories/b6b62ebff80647cda8492073f399bd5e"
    },
    {
      id: "30daymapchallenge",
      title: "#30DayMapChallenge",
      tag: "Cartography · 2025 and 2026",
      summary: "My maps from the daily mapping challenge held every November.",
      image: "images/30daymap-cover.jpg",  // cover picture
      description: [
        "The #30DayMapChallenge is a daily mapping challenge held every November, with a different theme for each day.",
        "I took part in 2025 and 2026 and made maps for several of the days, and this gallery is still growing.",
        "Together with map enthusiasts from Uzbekistan, I also collaborate on GitHub, where all the mapmakers share their maps and data in one repository."
      ],
      link: "https://30daymapchallenge.com/",
      repo: "https://github.com/NodiraTillayeva/30DayMapChallengeUzbekistan/tree/main",

      // To add a map, put the picture in images/30day/ and add one line, for example:
      // { day: 2, title: "My map title", image: "images/30day/2026-02.jpg", tools: "QGIS" },
      years: [
        { year: 2026, maps: [
          {
            "day": 1,
            "theme": "Points",
            "title": "Fire Stations in Uzbekistan",
            "image": "images/30day/2026-01.jpg",
            "tools": "ArcGIS Online · Overpass Turbo · OpenStreetMap",
            "text": "Kicking off the 2026 challenge with the spatial distribution of fire stations across Uzbekistan, with a closer look at Tashkent.",
            "links": [
              [
                "Explore the online map",
                "https://lnkd.in/eczF44y6"
              ]
            ],
            "details": [
              [
                "Idea",
                "As always, the challenge starts with points to warm up. I explored how point features can represent real-world services."
              ],
              [
                "Data and tool",
                "OpenStreetMap, extracted using Overpass Turbo · ArcGIS Online"
              ]
            ]
          },
          {
            "day": 3,
            "theme": "Polygons",
            "title": "Atmospheric Pollutant Emissions in Uzbekistan, 2025",
            "image": "images/30day/2026-03.jpg",
            "tools": "ArcGIS Pro · ArcGIS Online · Canva",
            "text": "A polygon-based thematic map of the annual atmospheric pollutants released from stationary sources in each region of Uzbekistan in 2025.",
            "details": [
              [
                "What the map shows",
                "Emissions in thousand tonnes from industrial facilities and other fixed sources. It shows how much pollution is released into the atmosphere, not air quality or pollutant concentrations in the air."
              ],
              [
                "An interesting finding",
                "Uzbekistan's total reported emissions increased from 729.0 thousand tonnes in 2010 to 1,188.2 thousand tonnes in 2025, an increase of about 63%. This may be connected to industrial development and changes in economic activity, but further research is needed to understand the main reasons."
              ],
              [
                "Data",
                "National Statistics Committee of Uzbekistan (stat.uz)"
              ]
            ]
          },
          {
            "day": 6,
            "theme": "Vintage",
            "title": "Vintage Map of Nukus, Soviet Era",
            "image": "images/30day/2026-06-nukus.gif",
            "tools": "ArcGIS Pro · Soviet-era topographic map · OpenStreetMap",
            "text": "A Soviet-era topographic map of Nukus georeferenced in ArcGIS Pro and compared with a modern OpenStreetMap basemap.",
            "details": [
              [
                "About the map",
                "The map was published in 1985 and shows the geographical situation as of 1979 (scale 1:100,000). I focused on the urban area and compared the historical map with a modern OpenStreetMap basemap."
              ],
              [
                "Data sources",
                "Soviet-era topographic map · OpenStreetMap"
              ],
              [
                "Reflection",
                "Old maps are still valuable sources for understanding geographical and urban change."
              ]
            ]
          },
          {
            "day": 7,
            "theme": "10-minute map",
            "title": "Urban Green Spaces of Yakkasaray, Tashkent",
            "image": "images/30day/2026-07.jpg",
            "tools": "Python · OpenStreetMap",
            "text": "An urban green space map of Yakkasaray District, Tashkent, combining green spaces, building footprints and the road network.",
            "details": [
              [
                "Datasets",
                "Green spaces and vegetation · Building footprints · Road network (all from OpenStreetMap)"
              ],
              [
                "In numbers",
                "10,124 buildings · 447 green polygons · 260.3 km of roads"
              ],
              [
                "Data and tool",
                "© OpenStreetMap contributors · Python (CRS: EPSG:32642)"
              ]
            ]
          },
          {
            "day": 9,
            "theme": "Urban",
            "title": "The Expanding City: Tashkent, 1975–2025",
            "image": "images/30day/2026-09-tashkent.gif",
            "tools": "Google Earth Engine · Python · GHSL",
            "text": "How much has Tashkent expanded over the past 50 years? An animation of the built-up area at five-year intervals, with a synchronized growth chart.",
            "details": [
              [
                "What I did",
                "Mapped changes in built-up surface area from 1975 to 2025 using the Global Human Settlement Layer (GHSL). The results show a substantial expansion, with development extending beyond the central part of Tashkent into the surrounding areas."
              ],
              [
                "Behind the map",
                "Google Earth Engine for data processing and analysis, and Python to create an animation that combines the historical urban development map with a synchronized graph of total built-up surface (147.79 km² in 1975)."
              ],
              [
                "Data",
                "Global Human Settlement Layer (GHSL), European Commission, Joint Research Centre (JRC)"
              ]
            ]
          },
          {
            "day": 11,
            "theme": "Sound",
            "title": "Mapping the Urban Noise: Nukus City",
            "image": "images/30day/2026-11.jpg",
            "tools": "archiMap · OpenStreetMap",
            "text": "Estimated traffic noise levels, from about 50 to 75 dB, across part of Nukus city, with building footprints and the Doslyk River.",
            "links": [
              [
                "archiMap",
                "https://lnkd.in/eB6Jwyvy"
              ]
            ],
            "details": [
              [
                "What the map shows",
                "How noise levels vary across the city, especially near busy roads and intersections. It is interesting to see how the location of roads and buildings influences noise patterns."
              ],
              [
                "A note about the data",
                "The noise levels are model-based estimates, not sound measurements taken in the field. It would be interesting to compare them with real measurements at different locations in Nukus."
              ],
              [
                "Location",
                "Nukus City area, Karakalpakstan, Uzbekistan"
              ],
              [
                "Data and tool",
                "OpenStreetMap and archiMap data · archiMap"
              ]
            ]
          },
          {
            "day": 12,
            "theme": "Power",
            "title": "Uzbekistan's Electricity Transmission Network",
            "image": "images/30day/2026-12.jpg",
            "tools": "Python · GeoPandas · Matplotlib",
            "text": "The country's high-voltage electricity network: 220 kV and 500 kV transmission lines, substations and major power plants.",
            "details": [
              [
                "What I did",
                "Explored the spatial distribution of Uzbekistan's electricity transmission infrastructure, with administrative boundaries for geographic context."
              ],
              [
                "Data source",
                "World Bank / EnergyData.info"
              ]
            ]
          },
          {
            "day": 13,
            "theme": "Interactions",
            "title": "Uzbekistan and the Global Economy, 2025",
            "image": "images/30day/2026-13.jpg",
            "tools": "Python · GeoPandas · Matplotlib",
            "text": "A global network map of Uzbekistan's top 20 export and import partners in 2025, with curved lines linking Uzbekistan to each country.",
            "details": [
              [
                "Reading the map",
                "Purple: exports from Uzbekistan\nGreen: imports into Uzbekistan\nEach glowing point is a trading partner. Connections are schematic, not transport routes."
              ],
              [
                "Data source",
                "National Statistics Committee of Uzbekistan, 2025"
              ]
            ]
          }
        ] },
        { year: 2025, maps: [
          {
            "day": 1,
            "theme": "Points",
            "title": "Public WiFi Locations in Tashkent",
            "image": "images/30day/2025-01.jpg",
            "tools": "Python (Jupyter) · Leaflet.js · GeoJSON",
            "text": "Public WiFi hotspot locations across the districts of Tashkent, shown as an interactive web map.",
            "details": [
              [
                "Data",
                "Public WiFi hotspot locations in Tashkent districts"
              ],
              [
                "Output",
                "Interactive HTML map and CSV dataset"
              ],
              [
                "Key features",
                "Point-based spatial data collection · District-level aggregation · Interactive web visualization · GeoJSON format for interoperability"
              ]
            ]
          },
          {
            "day": 2,
            "theme": "Lines",
            "title": "Transportation Network of Karakalpakstan",
            "image": "images/30day/2025-02.jpg",
            "tools": "QGIS · Overpass Turbo",
            "text": "Railways, highways and local roads of Karakalpakstan, styled by hierarchy, with main settlements and lakes.",
            "details": [
              [
                "Data sources",
                "Railways (OpenStreetMap) · National highways (major road network) · Local roads (secondary network) · Main settlements · Lakes and water features"
              ],
              [
                "Method",
                "1. Downloaded OSM data via Overpass Turbo. 2. Clipped all layers to the Karakalpakstan boundary. 3. Styled the network by hierarchy. 4. Processed and visualized in QGIS."
              ],
              [
                "Datasets",
                "Railway, Highways, Local_Roads, Main_Settlements, Lakes and KarakalpakstanArea (GeoJSON)"
              ]
            ]
          },
          {
            "day": 3,
            "theme": "Polygons",
            "title": "Land Use / Land Cover Change in Karakalpakstan, 2017–2024",
            "image": "images/30day/2025-03.jpg",
            "tools": "ArcGIS Pro · Sentinel-2 10 m LULC",
            "text": "Land use and land cover change analysis for Karakalpakstan from 2017 to 2024, with area shares for both years.",
            "details": [
              [
                "Key findings",
                "Decreased: crop areas, flooded vegetation and water bodies.\nMost visible changes: near the Aral Sea region."
              ],
              [
                "Land cover classes",
                "Water · Crops · Built area · Flooded vegetation · Rangeland · Trees · Bare ground"
              ],
              [
                "Data and method",
                "Sentinel-2 10 m LULC (2017, 2024). Processed in ArcGIS Pro with a polygon-based land cover analysis."
              ]
            ]
          },
          {
            "day": 4,
            "theme": "My Data",
            "title": "My Travel Map",
            "image": "images/30day/2025-04.jpg",
            "tools": "Leaflet.js · OpenStreetMap · JavaScript · HTML/CSS",
            "text": "An interactive web map of the cities I have visited. Clicking a marker opens a popup with photos from that city.",
            "details": [
              [
                "Features",
                "Custom markers for each visited city · Photo popups with city images · Interactive: click markers to view details · Personal dataset with real travel data"
              ],
              [
                "Data structure",
                "City name · Latitude/Longitude · Photo URL · Visit date (optional)"
              ],
              [
                "Files",
                "index.html (main page) · script.js (map logic and city data) · style.css (styling) · tumaristravel.jpg (showcase image)"
              ]
            ]
          },
          {
            "day": 8,
            "theme": "Urban",
            "title": "Urban Heat Island Effect in Tashkent",
            "image": "images/30day/2025-08.jpg",
            "more": [
              "images/30day/2025-08-lst.jpg"
            ],
            "tools": "ArcGIS Pro · Landsat 9 (TIRS) · USGS Earth Explorer",
            "text": "Urban Heat Island analysis for Tashkent from Landsat 9 thermal imagery (2024), shown with the land surface temperature map.",
            "details": [
              [
                "Key findings",
                "Temperature varies across Tashkent's urban fabric. Built-up areas show higher surface temperatures, vegetation zones show a cooling effect, and the dense urban core shows a clear UHI pattern."
              ],
              [
                "Workflow",
                "1. Download Landsat 9 Level-2 imagery (USGS Earth Explorer). 2. Extract the thermal band (Band 10). 3. Calculate LST: DN to radiance, brightness temperature, emissivity correction, then LST in °C. 4. Classify into UHI zones (high >35 °C, moderate 30–35 °C, low 25–30 °C, normal <25 °C). 5. Visualize in ArcGIS Pro."
              ],
              [
                "Data",
                "Landsat 9 TIRS, 100 m thermal resampled to 30 m, 2024. Processed with ArcGIS Pro Spatial Analyst and Image Analysis."
              ],
              [
                "Applications",
                "Urban planning and heat mitigation · Green infrastructure planning · Climate adaptation analysis · Public health risk assessment"
              ]
            ]
          },
          {
            "day": 9,
            "theme": "Analog",
            "title": "Hand-drawn Physical Map of Karakalpakstan",
            "image": "images/30day/2025-09.jpg",
            "tools": "Colored pencils · Paper",
            "text": "A physical map of Karakalpakstan drawn by hand with colored pencils, using traditional cartography methods.",
            "details": [
              [
                "Shows",
                "Elevation tints (0–300 m), the Amudarya and its delta, the Aral Sea, main towns, and symbols for natural gas, salt, glauconite and brick-tile"
              ]
            ]
          },
          {
            "day": 10,
            "theme": "Air",
            "title": "Nitrogen Dioxide (NO₂) over Uzbekistan, 2025",
            "image": "images/30day/2025-10.jpg",
            "tools": "Google Earth Engine (JavaScript API) · Sentinel-5P TROPOMI",
            "text": "Mean tropospheric NO₂ column density over Uzbekistan from January to May 2025, with a custom legend.",
            "links": [
              [
                "Open Earth Engine code",
                "https://code.earthengine.google.com/d49cf8c9bf5907988c297f2e34a4c6c5"
              ]
            ],
            "details": [
              [
                "Data and method",
                "Satellite: Sentinel-5P (TROPOMI). Parameter: NO₂ column number density (mol/m²). Period: January – May 2025. Platform: Google Earth Engine. Resolution: about 7 km atmospheric column. Provider: European Space Agency (ESA)."
              ],
              [
                "Reading the map",
                "Red: high concentration (industrial and urban areas)\nYellow-green: moderate levels\nBlue-black: low concentration (rural areas)"
              ],
              [
                "Insights",
                "Urban centers show elevated NO₂ levels · Major transportation corridors are visible · Useful for air quality monitoring and health studies"
              ]
            ],
            "code": "// Load Sentinel-5P NO2 data\nvar no2 = ee.ImageCollection(\"COPERNICUS/S5P/OFFL/L3_NO2\");\n\n// Calculate mean NO2 concentration\nvar image = no2.filterDate('2025-01-01', '2025-05-30')\n              .select('NO2_column_number_density')\n              .mean()\n              .clip(AOI);\n\n// Visualization parameters\nvar band_viz = {\n  min: 0,\n  max: 0.0002,\n  palette: ['black', 'blue', 'purple', 'cyan', 'green', 'yellow', 'red']\n};\n\nMap.addLayer(image, band_viz);"
          },
          {
            "day": 10,
            "theme": "10-minute map",
            "title": "Mirabad Cafes Map",
            "image": "images/30day/2025-10b.jpg",
            "tools": "OpenStreetMap · kepler.gl · GeoJSON",
            "text": "A quick interactive cafe locator for Mirabad district, Tashkent, made in under 10 minutes.",
            "details": [
              [
                "Features",
                "Cafe locations from OSM · District boundary visualization · Created in under 10 minutes · Web-based interactive map"
              ],
              [
                "Files",
                "Mirabad Cafes.html (interactive web map) · mirabad_cafes.geojson (cafe locations) · mirabad_boundary.geojson (district boundary)"
              ]
            ]
          },
          {
            "day": 11,
            "theme": "Minimal",
            "title": "Minimal Map of Nukus",
            "image": "images/30day/2025-11.jpg",
            "tools": "Overpass Turbo · QGIS · Canva",
            "text": "Minimalist cartography of Nukus city with only essential urban infrastructure: roads, waterways and the city boundary.",
            "details": [
              [
                "Design principles",
                "Simplicity: only essential features · Clean lines · Balanced composition with negative space · Monochrome palette, with water as the only color"
              ],
              [
                "Workflow",
                "1. Extract OSM data via Overpass Turbo. 2. Import to QGIS for cleaning and processing. 3. Export vector layers. 4. Style in Canva for the final design."
              ],
              [
                "Datasets",
                "Nukus_border.geojson (city boundary) · Nukus_Roads.geojson (road network) · Nukus_Waterway.geojson (water features)"
              ],
              [
                "Idea",
                "\"Less is more\": removing unnecessary details to highlight the essential urban structure of Nukus."
              ]
            ]
          },
          {
            "day": 15,
            "theme": "Fire",
            "title": "Burn Severity, Syrdarya Region",
            "image": "images/30day/2025-15.jpg",
            "tools": "Google Earth Engine · Python (Jupyter) · GIS · HTML/JavaScript",
            "text": "Burn severity in the Syrdarya region of Uzbekistan from a pre/post-fire dNBR comparison of Landsat 8/9 imagery.",
            "details": [
              [
                "Analysis",
                "dNBR (differenced Normalized Burn Ratio), Landsat 8/9, pre/post-fire comparison"
              ],
              [
                "Burn severity classes",
                "High severity (>0.66)\nModerate-high (0.44–0.66)\nModerate-low (0.25–0.44)\nLow severity (0.1–0.25)\nUnburned (<0.1)"
              ],
              [
                "Fire detection data",
                "NASA FIRMS (MODIS, VIIRS), 375 m – 1 km, daily updates"
              ],
              [
                "Workflow",
                "1. Download FIRMS fire detections. 2. Filter by region and date. 3. Aggregate by month/season. 4. Calculate fire frequency. 5. Visualize temporal patterns. 6. Assess burn severity (dNBR)."
              ],
              [
                "Key findings",
                "Seasonal fire patterns in Uzbekistan · Agricultural burning trends · High-risk area identification · Spatial distribution of burn severity"
              ],
              [
                "Applications",
                "Agricultural monitoring · Wildfire risk assessment · Air quality impact analysis · Land management planning"
              ]
            ]
          },
          {
            "day": 16,
            "theme": "Cell",
            "title": "Gridded Population Density of Uzbekistan",
            "image": "images/30day/2025-16.jpg",
            "tools": "ArcGIS Pro · Kontur Population data",
            "text": "Detailed Kontur population data (H3 hexagons) aggregated into a uniform 10 km × 10 km grid to show population density across Uzbekistan.",
            "details": [
              [
                "What I did",
                "Converted detailed hexagon data into a uniform grid, performed spatial analysis through spatial joins to gain insights, and refined the map design for clarity and readability."
              ],
              [
                "Data and tool",
                "Kontur Population data · ArcGIS Pro"
              ]
            ]
          },
          {
            "day": 17,
            "theme": "New tool",
            "title": "Fire Stations in Tashkent",
            "image": "images/30day/2025-17.jpg",
            "tools": "Carto · OpenStreetMap",
            "text": "My first map in Carto: fire stations imported from OpenStreetMap and visualized quickly on an interactive map.",
            "links": [
              [
                "Carto",
                "https://carto.com/"
              ]
            ],
            "details": [
              [
                "Experience",
                "Carto is a good tool for fast spatial visualization and exploration. It was easy to style and analyze the data."
              ],
              [
                "Data and tool",
                "OpenStreetMap · Carto"
              ]
            ]
          },
          {
            "day": 20,
            "theme": "Water",
            "title": "Charvak Reservoir Chlorophyll Map (NDCI), 2024",
            "image": "images/30day/2025-20.jpg",
            "tools": "Google Earth Engine · Sentinel-2",
            "text": "Chlorophyll levels in the Charvak Reservoir estimated from 2024 Sentinel-2 imagery using the Normalized Difference Chlorophyll Index (NDCI).",
            "details": [
              [
                "Method",
                "Used NDWI to mask out land and focus on water areas, then calculated NDCI to measure algae growth. Made composites for the full year and for June–December to capture seasonal changes."
              ],
              [
                "Reading the map",
                "Blue: low chlorophyll (cleaner water)\nYellow: moderate algae\nRed: high algae, indicating possible water quality concerns"
              ],
              [
                "Why it matters",
                "Chlorophyll concentration tells us a lot about algae growth and the ecological health of lakes and reservoirs."
              ],
              [
                "Data and tool",
                "Sentinel-2 · Google Earth Engine"
              ]
            ]
          },
          {
            "day": 21,
            "theme": "Icons",
            "title": "Korzinka Supermarkets in Tashkent",
            "image": "images/30day/2025-21.jpg",
            "tools": "OpenStreetMap · carto.com",
            "text": "A quick map of Korzinka, the city's most popular supermarket chain, with each store shown as a shopping cart icon.",
            "details": [
              [
                "Idea",
                "A fun way to turn simple point data into a visual story, showing the distribution of Korzinka across the city."
              ],
              [
                "Data and tool",
                "OpenStreetMap · carto.com"
              ]
            ]
          }
        ] }
      ]
    },
    {
      "id": "turkiye-earthquake",
      "title": "2023 Türkiye–Syria Earthquake",
      "tag": "Advanced Remote Sensing · InSAR",
      "summary": "Mapping ground deformation near Pazarcık with Sentinel-1 radar interferometry in SNAP.",
      "image": "images/earthquake/cover.jpg",
      "subtitle": "Comparison of Differential and Topographic Interferograms for Geohazard Analysis: A Case Study of the 2023 Türkiye–Syria Earthquake",
      "report": [
        {
          "p": "MSc Applied geoinformatics · Student : Tumaris Ramanova · Advanced Remote Sensing · Assignment II"
        },
        {
          "h": "Study area"
        },
        {
          "p": "A few years ago, I remember watching heartbreaking reels on Instagram showing the effects of strong earthquakes in Türkiye. It was difficult to watch because I had some friends living there at that time. The first earthquake was one of the strongest earthquakes to hit Türkiye in many years."
        },
        {
          "p": "On February 6, 2023, a magnitude 7.8 earthquake struck southern Türkiye near the border with Syria. About nine hours later, another powerful earthquake with a magnitude of 7.5 occurred nearby. (Source : https://disasterphilanthropy.org/disasters/2023-turkey-syria-earthquake/) These earthquakes caused severe destruction and affected millions of people in both countries. For this assignment, I chose the Pazarcık region in southern Türkiye as the study area because it is located close to the epicenter of the earthquake and experienced significant ground deformation."
        },
        {
          "fig": "Figure 1. Study area. Pazarcik Region in Turkey.",
          "images": [
            "images/earthquake/fig-00.jpg"
          ],
          "source": "https://www.openstreetmap.org/relation/1341119#map=10/37.4918/37.4263"
        },
        {
          "p": "Based on the tutorials, I tried to verify that the event exists and get the event details from the USGS earthquake data catalog. Here is the screenshot from the search results."
        },
        {
          "fig": "Figure 2. Searching results of earthquake details from USGS.",
          "images": [
            "images/earthquake/fig-01.jpg"
          ]
        },
        {
          "p": "I filtered the area of Turkey and Syria from 05.02.2023 to 07.02.2023."
        },
        {
          "h": "Downloading the Data:"
        },
        {
          "p": "For downloading the SAR data I will use the ASF Data Search. I will download the data by using these parameters :"
        },
        {
          "fig": "Figure 3. Search Filters in the ASF Data Search",
          "images": [
            "images/earthquake/fig-02.jpg"
          ]
        },
        {
          "p": "From the results I will download the two images for before the event and the after the event. The dates are like this:\nBefore the event : February 4 2023\nAfter the event: February 28, 2023."
        },
        {
          "fig": "Figure 4. Downloading the datas",
          "images": [
            "images/earthquake/fig-03.jpg"
          ]
        },
        {
          "h": "Image Processing"
        },
        {
          "p": "For processing the images I used SNAP. I added downloaded images to SNAP:"
        },
        {
          "fig": "Figure 5. Adding the images to SNAP",
          "images": [
            "images/earthquake/fig-04.jpg"
          ]
        },
        {
          "p": "Now i will split data to area of interest by using these orders :\nRadar > Sentinel-1 TOPS > S-1 Tops Split"
        },
        {
          "fig": "Figure 6. Splitting parameters",
          "images": [
            "images/earthquake/fig-06.jpg",
            "images/earthquake/fig-05.jpg"
          ]
        },
        {
          "p": "I will do the same process to the second image and split."
        },
        {
          "fig": "Figure 7. Visualising the images side by side",
          "images": [
            "images/earthquake/fig-07.jpg"
          ]
        },
        {
          "h": "Orbit correction"
        },
        {
          "p": "To apply for correction of orbit I will go to Radar > Apply Orbit File"
        },
        {
          "fig": "Figure 8. Correcting Orbital Path",
          "images": [
            "images/earthquake/fig-08.jpg"
          ]
        },
        {
          "h": "Generating Topographic Interferogram"
        },
        {
          "p": "To do Back Geocoding and Enhanced Spectral Diversity I will go to\nRadar > Coregistration > S-1 Tops Coregistration > S1- Back Geocoding"
        },
        {
          "fig": "Figure 9. Beck Geocoding parameters",
          "images": [
            "images/earthquake/fig-09.jpg"
          ]
        },
        {
          "p": "For the Enhanced Spectral diversity step I will go to Radar > Coregistration > S1 TOPS Coregistration > S-1 Enhanced Spectral Diversity"
        },
        {
          "fig": "Figure 10. Enhanced Spectral Diversity parameters",
          "images": [
            "images/earthquake/fig-10.jpg"
          ]
        },
        {
          "p": "Now I will calculate the phase difference between two images.\nRadar > Interferometric > Products > Interferogram Formation"
        },
        {
          "fig": "Figure 11. Interferogram Formation parameters",
          "images": [
            "images/earthquake/fig-11.jpg"
          ]
        },
        {
          "p": "For the TOPSAR Deburst part I will go to RADAR > Sentinel 1 - TOPS > S-1 TOPS-Deburst"
        },
        {
          "fig": "Figure 12. Visualising the results",
          "images": [
            "images/earthquake/fig-12.jpg"
          ]
        },
        {
          "h": "Generation of Differential Interferogram"
        },
        {
          "p": "By creating a differential interferogram, the topographic effects can be removed, making it easier to observe phase changes caused by ground deformation. For the Topographic phase removal I will go to Radar > Interferometric > Products > Topographic Phase Removal"
        },
        {
          "fig": "Figure 13. Topographic Phase Removal parameters",
          "images": [
            "images/earthquake/fig-13.jpg"
          ]
        },
        {
          "p": "We create square pixels so that the range and azimuth resolutions become more similar, since pixels are usually easier to interpret in square form. For this I will go RADAR > SAR utilities > Multilooking"
        },
        {
          "fig": "Figure 14. Multilooking parameters",
          "images": [
            "images/earthquake/fig-14.jpg"
          ]
        },
        {
          "p": "The next step is filtering noise. I will go to Radar > Interferometric > Filtering > Goldstein Phase Filtering."
        },
        {
          "fig": "Figure 15. Goldstein Phase Filtering parameters",
          "images": [
            "images/earthquake/fig-15.jpg"
          ]
        },
        {
          "fig": "Figure 16. The result image",
          "images": [
            "images/earthquake/fig-16.jpg"
          ]
        },
        {
          "h": "Generation of Displacement Map"
        },
        {
          "p": "After generating the filtered interferogram in SNAP, I started installing the Snaphhu plugin as instructed."
        },
        {
          "p": "Then the filtered interferogram exported from SNAP using the Radar > Interferometric > Unwrapping > SNAPHU Export."
        },
        {
          "p": "Finally, the unwrapped result imported back into SNAP using the Import tool for further visualization and analysis.Radar > Interferometric > Unwrapping > SNAPHU import"
        },
        {
          "fig": "Figure 17. The unwrapped result",
          "images": [
            "images/earthquake/fig-17.jpg"
          ]
        },
        {
          "p": "So the next step is converting unwrapped phase to Displacement phase"
        },
        {
          "fig": "Figure 18. Phase of Displacement result",
          "images": [
            "images/earthquake/fig-19.jpg"
          ]
        },
        {
          "fig": "Figure 19. Terrain Correction result",
          "images": [
            "images/earthquake/fig-18.jpg"
          ]
        },
        {
          "p": "The unwrapped image illustrates kinda more continuously phase surface compared to the wrapped phase image. Across the study area smooth color transitions can be observed. In the displacement map some areas show strong displacement signals and some areas remain stable."
        }
      ]
    },
    {
      "id": "object-based-classification",
      "title": "Object-Based Image Classification",
      "tag": "Advanced Remote Sensing · eCognition",
      "summary": "Supervised classification with SVM and KNN, and object features for classification in eCognition.",
      "image": "images/classification/cover.jpg",
      "subtitle": "Supervised classification, machine learning and object features",
      "description": [
        "This project has two parts, both completed in eCognition for the Advanced Remote Sensing course: a supervised object-based land cover classification of the Salzach area, and an exploration of object features on a QuickBird image of Salzburg."
      ],
      "parts": [
        {
          "name": "Part 1 · Supervised Classification",
          "blocks": [
            {
              "p": "The aim of this exercise was to perform a supervised object-based classification in eCognition using training samples and to compare the results obtained from different classifiers and feature sets."
            },
            {
              "h": "1. Data and Segmentation"
            },
            {
              "p": "A PlanetScope image (BGRNIR) of the Salzach area was used for the classification. The image was first segmented using multiresolution segmentation to create image objects. These objects served as the basis for the object-based classification. (Figure 1)"
            },
            {
              "fig": "Figure 1. The result of multi-resolution",
              "images": [
                "images/classification/segmentation.jpg"
              ]
            },
            {
              "h": "2. Training Samples"
            },
            {
              "p": "Five land cover classes were defined:"
            },
            {
              "fig": "Class hierarchy",
              "images": [
                "images/classification/classes.jpg"
              ]
            },
            {
              "p": "Representative image objects were manually selected as training samples for each class. These samples were used to train the classifiers. I used the Sample Editor window to compare the spectral signatures of the selected classes. This helped me identify the features that best distinguish one class from another and are suitable for classification. The figure below shows the spectral signature differences between pasture and arable land. (Figure 2)"
            },
            {
              "fig": "Figure 2. Spectral signature of Arable land and Patures",
              "images": [
                "images/classification/signatures.jpg"
              ]
            },
            {
              "h": "3. Classification Using SVM"
            },
            {
              "p": "The first classification was performed using the Support Vector Machine (SVM) classifier. The following spectral features were used:"
            },
            {
              "list": [
                "Mean Layer 1 (Blue)",
                "Mean Layer 2 (Green)",
                "Mean Layer 3 (Red)",
                "Mean Layer 4 (NIR)"
              ]
            },
            {
              "p": "The classifier was trained using the selected samples and then applied to all image objects. (Figure 3.)"
            },
            {
              "fig": "Figure 3. Support Vector Machine (SVM) result",
              "images": [
                "images/classification/svm.jpg"
              ]
            },
            {
              "p": "The result of the Support Vector Machine (SVM) algorithm was satisfactory. Most of the classes were more correct than I expected. After this I decided to try the KNN model too."
            },
            {
              "h": "4. Classification Using KNN"
            },
            {
              "p": "For the K-Nearest Neighbors (KNN) classifier the following features were used:"
            },
            {
              "list": [
                "Mean Layer 1",
                "Mean Layer 2",
                "Mean Layer 3",
                "Mean Layer 4",
                "Brightness",
                "GLCM Homogeneity",
                "Area"
              ]
            },
            {
              "fig": "Figure 4. The result of K-Nearest Neighbors (KNN) model",
              "images": [
                "images/classification/knn.jpg"
              ]
            },
            {
              "p": "After comparing the results of the two classifiers, I found that the SVM classification performed better for this dataset. In particular, the water class was identified more accurately by the SVM model. The KNN classifier misclassified some water areas as other land cover types, resulting in less accurate class boundaries. Therefore, I consider the SVM classification to be more reliable for this study area. The better performance of SVM may be related to its ability to separate classes more effectively in the multidimensional feature space."
            }
          ]
        },
        {
          "name": "Part 2 · Object Features",
          "blocks": [
            {
              "q": "Question 1: What becomes obvious if you compare the values for the two objects of the chessboard segmentation?"
            },
            {
              "p": "When comparing the river and boat objects, it becomes obvious that their spectral feature values are different. For example, the boat object has a higher mean value in Layer 1 (659.91) than the river object (264.47). The NDVI values also differ, with the river having an NDVI of -0.35 and the boat having an NDVI close to 0 (0.01). However, both objects have the same area (100 pixels) and shape index (1) because they were created using the chessboard segmentation algorithm."
            },
            {
              "fig": "River",
              "images": [
                "images/classification/river.jpg"
              ]
            },
            {
              "fig": "Boat",
              "images": [
                "images/classification/boat.jpg"
              ]
            },
            {
              "q": "Question 2: Which features don't make that much sense in this case?"
            },
            {
              "p": "The area and shape index features do not make much sense in this case because all chessboard objects have the same size and regular square shape. Therefore, these features have identical values for both objects and do not help distinguish between different classes. Spectral features and NDVI are more useful for separating objects such as water and boats."
            },
            {
              "q": "Question 3: How many objects were classified as water?"
            },
            {
              "p": "Three objects were classified as water."
            },
            {
              "fig": "Classification of the QuickBird image",
              "images": [
                "images/classification/water.jpg"
              ]
            },
            {
              "q": "Question 4: What is the area of the whole vegetation class?"
            },
            {
              "p": "The total area of the vegetation class was 158,660 pixels. Then I changed it to the real world unit ( ha) , and it become 5.71 ha."
            },
            {
              "fig": "Project/Map features",
              "images": [
                "images/classification/area.jpg"
              ]
            },
            {
              "q": "Question 5: What is the meaning of the distance value when you create the feature?"
            },
            {
              "p": "The distance value defines how far eCognition searches in the object hierarchy for a super-object of the selected class. A distance value of 1 means that only the direct parent object is checked. In this exercise, the lower-level objects are tested to see whether their immediate parent object belongs to the vegetation class."
            }
          ]
        }
      ]
    },
    {
      "id": "house-price-prediction",
      "title": "California House Price Prediction",
      "tag": "GeoAI · Machine Learning · Python",
      "summary": "Comparing Random Forest, Gradient Boosting and SVR to predict house prices, with cross-validation and tuning.",
      "image": "images/geoai/cover.jpg",
      "subtitle": "GeoAI course assignment: a supervised regression workflow",
      "facts": [
        [
          "Task",
          "Regression, 20,640 areas"
        ],
        [
          "Models",
          "Random Forest · Gradient Boosting · SVR"
        ],
        [
          "Evaluation",
          "5-fold cross-validation, held-out test set"
        ],
        [
          "Best test RMSE",
          "$47,742 (R² 0.83)"
        ]
      ],
      "report": [
        {
          "h": "Summary"
        },
        {
          "p": "The goal was to predict the median house value of an area in California from its location, house age, rooms, population, median income and distance to the ocean. It is a regression problem on 20,640 areas. I compared three models (Random Forest, Gradient Boosting and SVR) with different feature sets and scaling methods, using 5-fold cross-validation and a pipeline that avoids data leakage. The test set (20%, stratified by income) was used only once, at the end."
        },
        {
          "h": "Key results"
        },
        {
          "table": {
            "cols": [
              "Model",
              "Best setup",
              "Test RMSE ($)",
              "Test MAE ($)",
              "R²"
            ],
            "rows": [
              [
                "Gradient Boosting (final model)",
                "All + engineered features, min-max, tuned",
                "47,742",
                "31,865",
                "0.830"
              ],
              [
                "Random Forest",
                "Geographic + Income, tuned",
                "47,793",
                "30,640",
                "0.829"
              ],
              [
                "SVR",
                "All + engineered features, standardised, untuned",
                "53,693",
                "35,081",
                "0.785"
              ]
            ],
            "note": "The baseline Random Forest (all 9 features, 100 trees) reached a cross-validated RMSE of $49,398."
          }
        },
        {
          "h": "What I found"
        },
        {
          "p": "Scaling matters only for SVR. Standardising cut its error by 43% (RMSE from $95,022 to $54,097), while the tree models were unaffected."
        },
        {
          "p": "Location is very important. Without longitude and latitude, the Random Forest error rose by 27%. More features were not always better: a small Geographic + Income set beat all original columns for Random Forest."
        },
        {
          "p": "Tuning helped Gradient Boosting most (−10.1% RMSE), Random Forest a little (−3.0%), and did not help SVR (+1.5%, reported as a neutral result)."
        },
        {
          "p": "Learning curves show strong overfitting for Random Forest, underfitting for SVR, and a middle case for Gradient Boosting. I chose Gradient Boosting because it overfits much less, although Random Forest is equally good by the numbers and has the lower MAE."
        },
        {
          "h": "Figures"
        },
        {
          "fig": "Actual vs predicted median house value and the prediction error for each of the 20,640 areas. Illustrative map: predictions come from 5-fold cross-validation with a Gradient Boosting model similar to the final one in the report.",
          "images": [
            "images/geoai/price-map.jpg"
          ]
        },
        {
          "fig": "Distribution of median house values. Values are capped at $500,000.",
          "images": [
            "images/geoai/distribution.jpg"
          ]
        },
        {
          "fig": "Feature correlation matrix. Median income has the strongest link to house value.",
          "images": [
            "images/geoai/correlation.jpg"
          ]
        },
        {
          "fig": "SVR: feature sets and scaling comparison. Without scaling the error is very large.",
          "images": [
            "images/geoai/svr-scaling.jpg"
          ]
        },
        {
          "fig": "Learning curves of the final models.",
          "images": [
            "images/geoai/learning-curves.jpg"
          ]
        },
        {
          "h": "Limitations and next steps"
        },
        {
          "p": "The dataset is the standard California housing data, and this was a GeoAI course assignment. Latitude and longitude were used as ordinary features, so a natural next step is to add spatial cross-validation, distance to the nearest city or coast, and a map of the prediction errors. More tuning settings and other models could also be tested."
        }
      ]
    }
  ],

  // Official daily themes
  themes: {
    2026: ["Points","Lines","Polygons","Clusters","Senses: Sight","Vintage","10 minute map","Utopia","Urban-rural","Prompting only","Senses: Sound","Power","Interactions","Borgesian map","Inside out","Collaborative map","Light & dark","NULL","Senses: Smell","Hexagons","OpenStreetMap","Projections","Senses: Taste","Network","Is this a map?","Water","New tool","Senses: Feeling","Raster","Pen & paper"]
  },

  // PUBLICATIONS (shown in this order)
  publications: [
    {
      "type": "Conference Poster",
      "year": "2026",
      "title": "Quantifying Urban Dynamics through Radiance Variability: A VIIRS-Based Analysis of the Tashkent Region",
      "authors": "Nargiza Abdullaeva, Tumaris Ramanova, Ilkhomjon Abdullaev",
      "venue": "AGIT 2026 Conference, Salzburg, Austria",
      "summary": "Monthly and annual VIIRS night-time light data (2012–2025) compared with population and industrial statistics to study urban dynamics in the Tashkent Region. At the conference, I presented the poster and participated in workshops and discussions on GIS, remote sensing, Earth observation, GeoAI, and digital twins.",
      "image": "images/publications/agit2026-poster.jpg",
      "links": [
        [
          "Download poster",
          "files/AGIT2026-poster.pdf"
        ]
      ]
    },
    {
      "type": "Journal Article",
      "year": "2025",
      "title": "Assessment of Land Surface Temperature Dynamics in Tashkent (2000–2024)",
      "authors": "Ilkhomjon Abdullaev, Lola Gulyamova, Nargiza Abdullaeva, Sattarbergan Avezov, Abdujalil Muminov, Tumaris Ramanova",
      "venue": "InterCarto. InterGIS, vol. 31, part 1, pp. 494–506",
      "summary": "Assessment of Land Surface Temperature changes in Tashkent (2000–2024) using Landsat imagery, NDVI, and geospatial analysis to investigate urban heat island dynamics.",
      "links": [
        [
          "Read PDF",
          "http://intercarto.msu.ru/jour/data/f3/article1333.pdf"
        ],
        [
          "DOI: 10.35595/2414-9179-2025-1-31-494-506",
          "https://doi.org/10.35595/2414-9179-2025-1-31-494-506"
        ]
      ]
    },
    {
      "type": "Conference Paper",
      "year": "2024",
      "title": "Modeling the Noise Map of the Dormitory of the National University of Uzbekistan",
      "authors": "Tumaris Ramanova, Ilkhomjon Abdullaev",
      "venue": "Computational Models and Technologies (CMT2024), Proceedings, Tashkent, pp. 175–178",
      "summary": "A study of noise pollution around the student dormitories of “Talabalar shaharchasi” in Tashkent. Noise levels measured during fieldwork were mapped in ArcMap to find hotspots, which were higher near major roads and commercial areas.",
      "links": [
        [
          "Conference website",
          "https://cmt.nuu.uz/en/"
        ]
      ]
    },
    {
      "type": "Article · Student Mobility",
      "year": "2024",
      "title": "Advantages of Credit Mobility and Double Degree Programs",
      "authors": "Tumaris Ramanova",
      "venue": "International Credit Mobility – 2024, Eighth Collection of Articles, p. 63",
      "summary": "I participated in the international Erasmus+ conference on the perspectives of higher education development in Uzbekistan, commemorating 30 years of EU–Uzbekistan cooperation in higher education through the Tempus (1994–2014) and Erasmus+ (2014–2024) programmes, and contributed my student mobility experience to this collection.",
      "links": [
        [
          "Read collection (PDF)",
          "https://erasmus.uz/storage/files/ICM/ICM-2024.pdf"
        ]
      ]
    }
  ]
};
