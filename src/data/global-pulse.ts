export type PulseCategory =
  | "Environmental"
  | "Political"
  | "Economic"
  | "Social"
  | "Technology"
  | "Science"
  | "Health"
  | "Humanitarian"

export type RegionKey =
  | "Global"
  | "North America"
  | "South America"
  | "Europe"
  | "Asia"
  | "Africa"
  | "Oceania"

export interface PulseMetric {
  label: string
  value: string
}

export interface PulseTimelineItem {
  label: string
  text: string
}

export interface PulseLink {
  label: string
  url: string
}

export interface PulseImage {
  url: string
  alt: string
  credit: string
  sourceUrl: string
}

export interface PulseEvent {
  id: string
  title: string
  summary: string
  whyItMatters: string
  details: string[]
  category: PulseCategory
  subcategory: string
  region: RegionKey
  country: string
  date: string
  location: [number, number]
  signal: string
  trend: "Rising" | "Stable" | "Volatile" | "Watch"
  urgency: "Low" | "Medium" | "High" | "Critical"
  confidence: "Source-backed" | "Derived brief" | "Watchlist"
  metrics: PulseMetric[]
  timeline: PulseTimelineItem[]
  sources: PulseLink[]
  image: PulseImage
}

export interface RegionView {
  id: RegionKey
  label: string
  center: [number, number]
}

const commonsImage = (fileName: string, width = 1400) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=${width}`

const commonsFilePage = (fileName: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName).replace(/%20/g, "_")}`

const image = (fileName: string, alt: string, credit: string): PulseImage => ({
  url: commonsImage(fileName),
  alt,
  credit,
  sourceUrl: commonsFilePage(fileName),
})

export const categories: PulseCategory[] = [
  "Environmental",
  "Political",
  "Economic",
  "Social",
  "Technology",
  "Science",
  "Health",
  "Humanitarian",
]

export const regions: RegionView[] = [
  { id: "Global", label: "Global", center: [12, 0] },
  { id: "North America", label: "North America", center: [-98, 42] },
  { id: "South America", label: "South America", center: [-62, -18] },
  { id: "Europe", label: "Europe", center: [12, 50] },
  { id: "Asia", label: "Asia", center: [96, 34] },
  { id: "Africa", label: "Africa", center: [20, 3] },
  { id: "Oceania", label: "Oceania", center: [141, -25] },
]

export const reportHighlights = [
  "April 2026 conditions are being shaped by conflict risk, commodity pressure, climate stress, public-health strain, and AI infrastructure demand.",
  "The strongest cross-category story is physical infrastructure: power, water, ports, grids, hospitals, data centers, and disaster response all connect local stress to global effects.",
  "Every signal below carries a why-it-matters field, source links, and a real online image so globe windows feel like report records instead of short cards.",
]

export const featureRows = [
  {
    label: "Windowed Globe",
    text: "Click a blue dot to open a floating intelligence window without leaving the planet view.",
  },
  {
    label: "Source Layer",
    text: "Each record separates the app summary from source notes, image attribution, and confidence level.",
  },
  {
    label: "Regional Lens",
    text: "Jump between continents, filter by category, and search across titles, countries, signals, and summaries.",
  },
  {
    label: "Analyst Brief",
    text: "Expanded context turns events into trends with metrics, timeline markers, and operational implications.",
  },
]

export const pulseEvents: PulseEvent[] = [
  {
    id: "india-heatwave-outlook",
    title: "Heatwave outlook intensifies",
    summary:
      "India is expected to face above-normal heatwave conditions across several regions during April through June 2026.",
    whyItMatters:
      "Heat risk is not only a weather story. It affects labor hours, school schedules, electricity demand, water access, crop stress, and hospital load at the same time.",
    details: [
      "Public agencies and utilities need early warning, cooling access, and peak-load planning before the most exposed weeks arrive.",
      "Urban heat islands can make dense neighborhoods meaningfully hotter than regional forecasts, raising risk for outdoor workers and older residents.",
      "Agriculture and water systems become part of the same signal because heat increases irrigation demand while reducing safe work windows.",
    ],
    category: "Environmental",
    subcategory: "Climate resilience",
    region: "Asia",
    country: "India",
    date: "2026-04-19",
    location: [20.59, 78.96],
    signal: "Extreme heat",
    trend: "Rising",
    urgency: "High",
    confidence: "Source-backed",
    metrics: [
      { label: "Season window", value: "Apr-Jun" },
      { label: "Risk channels", value: "5" },
      { label: "Primary load", value: "Power" },
    ],
    timeline: [
      { label: "Outlook", text: "Above-normal heatwave conditions flagged for the pre-monsoon period." },
      { label: "Response", text: "Health, water, labor, and grid systems prepare for overlapping pressure." },
    ],
    sources: [
      { label: "India Meteorological Department", url: "https://mausam.imd.gov.in/" },
      { label: "European Space Agency heat image", url: commonsFilePage("Heatwave across India ESA24052285.jpeg") },
    ],
    image: image(
      "Heatwave across India ESA24052285.jpeg",
      "Satellite heat map of land surface temperatures across India",
      "European Space Agency / Copernicus Sentinel-3 via Wikimedia Commons",
    ),
  },
  {
    id: "global-clean-water-access",
    title: "Clean-water access initiative expands",
    summary:
      "A major global water-access push is being framed around resilience, sanitation, and infrastructure for up to one billion people.",
    whyItMatters:
      "Water access links climate adaptation, health, education, gender equity, and development finance. A water project can change daily time use as much as it changes public health.",
    details: [
      "The strongest app angle is to treat clean water as infrastructure, not charity: pumps, treatment, maintenance, governance, and finance all determine whether access lasts.",
      "Water insecurity also amplifies disease risk when sanitation systems are under pressure.",
      "The signal connects directly with heat, drought, urban growth, and food-price vulnerability.",
    ],
    category: "Environmental",
    subcategory: "Water security",
    region: "Global",
    country: "Global",
    date: "2026-04-19",
    location: [0, 20],
    signal: "Water resilience",
    trend: "Rising",
    urgency: "High",
    confidence: "Derived brief",
    metrics: [
      { label: "People framed", value: "1B" },
      { label: "Core systems", value: "Water" },
      { label: "Risk link", value: "Health" },
    ],
    timeline: [
      { label: "Coverage", text: "Earth Day reporting highlights water access as a global development priority." },
      { label: "App use", text: "Best shown as a cross-region layer rather than a single city marker." },
    ],
    sources: [
      { label: "UN Water", url: "https://www.unwater.org/" },
      { label: "Image source", url: commonsFilePage("Water pump running through the mau forest.jpg") },
    ],
    image: image(
      "Water pump running through the mau forest.jpg",
      "A water pump and supply infrastructure in Kenya",
      "Wikimedia Commons contributor photo",
    ),
  },
  {
    id: "hungary-carbon-tax-ruling",
    title: "EU court rejects carbon-tax structure",
    summary:
      "The EU's top court ruled that Hungary's tax approach on CO2 emission allowances weakened incentives to cut emissions.",
    whyItMatters:
      "Climate policy depends on incentive design. A court decision can reprice industrial plans and change how companies evaluate emissions-reduction investments.",
    details: [
      "The ruling turns a technical tax design into a market signal for heavy industry and power producers.",
      "It shows why legal risk belongs on climate dashboards alongside temperature, emissions, and finance data.",
      "For the app, this is a useful example of a political signal that is really about policy mechanics.",
    ],
    category: "Political",
    subcategory: "Climate law",
    region: "Europe",
    country: "Hungary / EU",
    date: "2026-04-16",
    location: [47.5, 19.04],
    signal: "Regulatory pricing",
    trend: "Watch",
    urgency: "Medium",
    confidence: "Source-backed",
    metrics: [
      { label: "Policy area", value: "ETS" },
      { label: "Legal venue", value: "CJEU" },
      { label: "Market signal", value: "Carbon" },
    ],
    timeline: [
      { label: "Case", text: "Tax design is challenged against EU emissions-market rules." },
      { label: "Signal", text: "The ruling reinforces incentives as a core part of climate regulation." },
    ],
    sources: [
      { label: "Court of Justice of the EU", url: "https://curia.europa.eu/" },
      { label: "Image source", url: commonsFilePage("European Court of Justice (ECJ) in Luxembourg with flags 0017 (1674479483).jpg") },
    ],
    image: image(
      "European Court of Justice (ECJ) in Luxembourg with flags 0017 (1674479483).jpg",
      "Court of Justice of the European Union buildings in Luxembourg",
      "Cedric Puisney via Wikimedia Commons",
    ),
  },
  {
    id: "santa-marta-transition-conference",
    title: "Fossil-fuel transition conference opens in Santa Marta",
    summary:
      "Colombia is using an international conference in Santa Marta to position fossil-fuel transition as foreign policy.",
    whyItMatters:
      "Climate diplomacy is becoming energy diplomacy. Exporters, importers, investors, and cities all need transition plans that can survive political and commodity-price cycles.",
    details: [
      "The conference gives South America a visible platform in global debates over phasing down fossil-fuel dependence.",
      "The signal combines environmental ambition with questions about jobs, revenue, development, and public consent.",
      "A map interface can pair the diplomatic location with resource, port, and biodiversity context.",
    ],
    category: "Environmental",
    subcategory: "Energy transition",
    region: "South America",
    country: "Colombia",
    date: "2026-04-24",
    location: [11.24, -74.2],
    signal: "Climate diplomacy",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Derived brief",
    metrics: [
      { label: "Host city", value: "Santa Marta" },
      { label: "Topic", value: "Fossil fuels" },
      { label: "Policy mode", value: "Diplomacy" },
    ],
    timeline: [
      { label: "Lead-up", text: "Countries frame transition away from fossil fuels as a diplomatic agenda." },
      { label: "Next", text: "Attention shifts to finance, worker transition, and national implementation." },
    ],
    sources: [
      { label: "UN Climate Change", url: "https://unfccc.int/" },
      { label: "Image source", url: commonsFilePage("Lost City Ruins.jpg") },
    ],
    image: image(
      "Lost City Ruins.jpg",
      "Ruins in the Sierra Nevada de Santa Marta region of Colombia",
      "Jan Arkesteijn via Wikimedia Commons",
    ),
  },
  {
    id: "imf-growth-outlook-war-shadow",
    title: "IMF trims global growth outlook",
    summary:
      "The IMF's April 2026 outlook frames the global economy as operating under war-related price, trade, and financial pressure.",
    whyItMatters:
      "Macro forecasts set expectations for hiring, trade, debt service, commodity exposure, and investment. Even small changes cascade across budgets and markets.",
    details: [
      "The brief highlights 3.1% projected global growth for 2026 under a limited-conflict assumption.",
      "The key risk is not only slower growth, but how energy and transport costs feed into inflation expectations and credit conditions.",
      "This is a global signal best displayed as a hub marker with regional spillover notes.",
    ],
    category: "Economic",
    subcategory: "Macro outlook",
    region: "Global",
    country: "Global",
    date: "2026-04-19",
    location: [38.9, -77.04],
    signal: "Growth risk",
    trend: "Volatile",
    urgency: "High",
    confidence: "Source-backed",
    metrics: [
      { label: "2026 growth", value: "3.1%" },
      { label: "Main risk", value: "War" },
      { label: "Channels", value: "Trade" },
    ],
    timeline: [
      { label: "April WEO", text: "Global growth is described against a backdrop of conflict and tighter conditions." },
      { label: "Watch", text: "Commodity prices and inflation expectations become leading indicators." },
    ],
    sources: [
      { label: "IMF World Economic Outlook", url: "https://www.imf.org/en/Publications/WEO" },
      { label: "Image source", url: commonsFilePage("IMF building HR.jpg") },
    ],
    image: image("IMF building HR.jpg", "International Monetary Fund headquarters in Washington DC", "International Monetary Fund via Wikimedia Commons"),
  },
  {
    id: "us-power-demand-records",
    title: "U.S. power use heads for new records",
    summary:
      "U.S. electricity demand is expected to reach fresh highs in 2026 and 2027 as data centers, industry, cooling, and electrification add load.",
    whyItMatters:
      "Energy demand is now a core digital-economy story. AI growth, grid capacity, power prices, clean-air goals, and local permitting are colliding.",
    details: [
      "Record demand changes the planning problem for utilities because new load can arrive faster than transmission or generation projects.",
      "The signal also reframes AI as a physical infrastructure question: where power is available, what fuel supplies it, and who pays for upgrades.",
      "State regulators and grid operators become important actors in technology geography.",
    ],
    category: "Economic",
    subcategory: "Power demand",
    region: "North America",
    country: "United States",
    date: "2026-04-07",
    location: [39.83, -98.58],
    signal: "Grid load",
    trend: "Rising",
    urgency: "High",
    confidence: "Source-backed",
    metrics: [
      { label: "Forecast years", value: "2026-27" },
      { label: "Load driver", value: "AI" },
      { label: "Constraint", value: "Grid" },
    ],
    timeline: [
      { label: "Forecast", text: "Electricity demand is expected to beat prior records." },
      { label: "Pressure", text: "Data centers and industrial loads compete for interconnection capacity." },
    ],
    sources: [
      { label: "U.S. Energy Information Administration", url: "https://www.eia.gov/electricity/" },
      { label: "Image source", url: commonsFilePage("Power Lines - Electricity Infrastructure.jpg") },
    ],
    image: image(
      "Power Lines - Electricity Infrastructure.jpg",
      "Power lines near Duluth Minnesota",
      "Tony Webster via Wikimedia Commons",
    ),
  },
  {
    id: "ai-data-center-air-quality",
    title: "AI data centers test clean-air progress",
    summary:
      "Data-center growth is adding local energy and air-quality trade-offs to the AI boom, especially where backup power and new generation are needed.",
    whyItMatters:
      "The public impact of AI is no longer limited to software. Communities are asking how compute expansion affects air, water, land, utility bills, and climate goals.",
    details: [
      "Facilities can drive demand for new substations, backup generators, water cooling, and long-duration power contracts.",
      "Permitting debates increasingly include emissions, noise, land use, and ratepayer exposure.",
      "The app can treat this as a technology signal with economic and environmental overlays.",
    ],
    category: "Technology",
    subcategory: "AI infrastructure",
    region: "North America",
    country: "United States",
    date: "2026-04-10",
    location: [33.75, -84.39],
    signal: "Compute footprint",
    trend: "Rising",
    urgency: "High",
    confidence: "Source-backed",
    metrics: [
      { label: "Primary load", value: "Compute" },
      { label: "Local issue", value: "Air" },
      { label: "Planning gap", value: "Power" },
    ],
    timeline: [
      { label: "Expansion", text: "AI demand pushes new data-center projects into more utility territories." },
      { label: "Trade-off", text: "Clean-air progress and electricity planning become linked." },
    ],
    sources: [
      { label: "U.S. EPA air topics", url: "https://www.epa.gov/environmental-topics/air-topics" },
      { label: "Image source", url: commonsFilePage("Server Rack (54126210834).jpg") },
    ],
    image: image("Server Rack (54126210834).jpg", "Server rack in a data-center environment", "Wikimedia Commons contributor photo"),
  },
  {
    id: "middle-east-commodity-risk",
    title: "Middle East conflict keeps commodity risk elevated",
    summary:
      "Conflict-related uncertainty continues to influence energy markets, shipping expectations, inflation assumptions, and security planning.",
    whyItMatters:
      "A regional security shock can become a global price shock through fuel costs, freight rates, insurance, port delays, and central-bank expectations.",
    details: [
      "The global brief frames war as a central macroeconomic risk because commodities and transport are fast transmission channels.",
      "Energy-importing economies are especially exposed when price pressure combines with currency weakness or debt service.",
      "This signal belongs across political and economic filters because the impacts are inseparable.",
    ],
    category: "Political",
    subcategory: "Geopolitical risk",
    region: "Asia",
    country: "Middle East",
    date: "2026-04-19",
    location: [26.6, 56.44],
    signal: "Commodity pressure",
    trend: "Volatile",
    urgency: "Critical",
    confidence: "Derived brief",
    metrics: [
      { label: "Risk channel", value: "Energy" },
      { label: "Market link", value: "Freight" },
      { label: "Policy effect", value: "Inflation" },
    ],
    timeline: [
      { label: "Shock", text: "Conflict risk feeds into commodity and route expectations." },
      { label: "Spillover", text: "Higher costs test domestic budgets and financial conditions." },
    ],
    sources: [
      { label: "U.S. EIA world oil transit chokepoints", url: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints" },
      { label: "Image source", url: commonsFilePage("Strait of Hormuz-svg-en.svg") },
    ],
    image: image("Strait of Hormuz-svg-en.svg", "Map of the Strait of Hormuz", "Goran tek-en and contributors via Wikimedia Commons"),
  },
  {
    id: "sudan-displacement-aid",
    title: "Sudan displacement and aid needs remain severe",
    summary:
      "Sudan continues to face large-scale humanitarian strain, including displacement, insecurity, and urgent aid needs.",
    whyItMatters:
      "Prolonged conflict reshapes civilian safety, regional stability, food systems, schools, hospitals, migration routes, and aid access over years.",
    details: [
      "The app should treat this as a continuing emergency rather than a single incident marker.",
      "The most useful detail fields are displacement, access constraints, food insecurity, health risk, and cross-border effects.",
      "Humanitarian records need clear confidence and source labels because numbers can change quickly.",
    ],
    category: "Humanitarian",
    subcategory: "Displacement",
    region: "Africa",
    country: "Sudan",
    date: "2026-04-19",
    location: [15.5, 32.56],
    signal: "Civilian protection",
    trend: "Volatile",
    urgency: "Critical",
    confidence: "Source-backed",
    metrics: [
      { label: "Crisis type", value: "Conflict" },
      { label: "Need", value: "Aid" },
      { label: "Risk", value: "Access" },
    ],
    timeline: [
      { label: "Conflict", text: "Civilian displacement and insecurity continue into another year." },
      { label: "Aid", text: "Humanitarian access and funding remain central constraints." },
    ],
    sources: [
      { label: "UN OCHA Sudan", url: "https://www.unocha.org/sudan" },
      { label: "Image source", url: commonsFilePage("Darfur IDPs 1 camp.jpg") },
    ],
    image: image("Darfur IDPs 1 camp.jpg", "Internally displaced persons camp in Sudan", "USAID via Wikimedia Commons"),
  },
  {
    id: "myanmar-earthquake-response",
    title: "Earthquake response continues after March shock",
    summary:
      "UN reporting describes ongoing response needs after the March 28 earthquake sequence centered near Mandalay and Sagaing.",
    whyItMatters:
      "Earthquakes become long response arcs. Transport, hospitals, shelter, water, and local livelihoods can stay disrupted after the shaking ends.",
    details: [
      "A globe marker should keep the story active while recovery, access, and reconstruction needs evolve.",
      "Damage to roads and bridges can slow emergency logistics and raise the cost of reaching affected communities.",
      "The signal is best paired with health and humanitarian filters, not only disaster categories.",
    ],
    category: "Humanitarian",
    subcategory: "Disaster response",
    region: "Asia",
    country: "Myanmar",
    date: "2026-04-19",
    location: [21.92, 95.95],
    signal: "Emergency response",
    trend: "Watch",
    urgency: "High",
    confidence: "Source-backed",
    metrics: [
      { label: "Event date", value: "Mar 28" },
      { label: "Response", value: "Ongoing" },
      { label: "Need type", value: "Shelter" },
    ],
    timeline: [
      { label: "Shock", text: "March 28 earthquake sequence affects central Myanmar." },
      { label: "Aftermath", text: "Needs continue across shelter, health, access, and infrastructure." },
    ],
    sources: [
      { label: "UN News", url: "https://news.un.org/en/" },
      { label: "Image source", url: commonsFilePage("2025-03-28 2025 Mandalay, Burma (Myanmar) Earthquake M7.7 earthquake shakemap (USGS).jpg") },
    ],
    image: image(
      "2025-03-28 2025 Mandalay, Burma (Myanmar) Earthquake M7.7 earthquake shakemap (USGS).jpg",
      "USGS earthquake shakemap for the Mandalay Myanmar earthquake",
      "USGS via Wikimedia Commons",
    ),
  },
  {
    id: "cholera-multi-country-burden",
    title: "Cholera burden spans multiple regions",
    summary:
      "WHO updates show continued cholera transmission across multiple countries, with the African Region carrying the highest reported burden in early 2026 periods.",
    whyItMatters:
      "Cholera risk moves through water, sanitation, displacement, rainfall, and fragile health systems. It can cross borders faster than public systems can respond.",
    details: [
      "Good app records should connect case surveillance with water access, vaccine supply, sanitation, and humanitarian displacement.",
      "A regional marker avoids overclaiming precision while still communicating broad public-health pressure.",
      "The story also links directly to clean-water investment and disaster response.",
    ],
    category: "Health",
    subcategory: "Outbreak surveillance",
    region: "Africa",
    country: "Multi-country",
    date: "2026-04-19",
    location: [0, 20],
    signal: "Waterborne disease",
    trend: "Rising",
    urgency: "High",
    confidence: "Source-backed",
    metrics: [
      { label: "WHO region", value: "Africa" },
      { label: "Transmission", value: "Water" },
      { label: "Response", value: "Surveillance" },
    ],
    timeline: [
      { label: "Updates", text: "WHO epidemiological updates continue to track multi-country outbreaks." },
      { label: "Response", text: "Water, sanitation, vaccine, and treatment systems remain pressure points." },
    ],
    sources: [
      { label: "WHO disease outbreak news", url: "https://www.who.int/emergencies/disease-outbreak-news" },
      { label: "Image source", url: commonsFilePage("Mobilising the community (7179612785).jpg") },
    ],
    image: image("Mobilising the community (7179612785).jpg", "Community health mobilization for cholera response", "Oxfam East Africa via Wikimedia Commons"),
  },
  {
    id: "roman-space-telescope-prelaunch",
    title: "Roman Space Telescope nears next phase",
    summary:
      "NASA says the Nancy Grace Roman Space Telescope has moved through major construction and prelaunch testing milestones.",
    whyItMatters:
      "Flagship science missions drive instrument development, astrophysics research, public interest, and international science planning.",
    details: [
      "Roman is designed to survey large areas of the sky in infrared, supporting dark energy, exoplanet, and Milky Way research.",
      "The app can use science records to balance crisis-heavy news with long-term research and engineering milestones.",
      "Space missions also make strong globe content because launch, operations, labs, and data users span multiple regions.",
    ],
    category: "Science",
    subcategory: "Space telescope",
    region: "North America",
    country: "United States",
    date: "2026-04-19",
    location: [38.99, -76.85],
    signal: "Space science",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Source-backed",
    metrics: [
      { label: "Mirror", value: "2.4m" },
      { label: "Instrument", value: "Wide" },
      { label: "Mission type", value: "Survey" },
    ],
    timeline: [
      { label: "Build", text: "Construction and integration milestones move the mission closer to launch prep." },
      { label: "Science", text: "Future surveys support dark energy, exoplanet, and galaxy studies." },
    ],
    sources: [
      { label: "NASA Roman mission", url: "https://science.nasa.gov/mission/roman-space-telescope/" },
      { label: "Image source", url: commonsFilePage("Nancy Grace Roman Space Telescope Illustrations (roman-cgi-still).jpg") },
    ],
    image: image(
      "Nancy Grace Roman Space Telescope Illustrations (roman-cgi-still).jpg",
      "Illustration of the Nancy Grace Roman Space Telescope",
      "NASA Goddard Space Flight Center via Wikimedia Commons",
    ),
  },
  {
    id: "artemis-ii-mission-window",
    title: "Artemis II coverage moves into mission mode",
    summary:
      "NASA's 2026 releases point to continued public coverage around Artemis II and the first crewed Orion mission around the Moon.",
    whyItMatters:
      "Human spaceflight concentrates science, engineering, supply chains, public engagement, and geopolitical prestige in one highly visible event.",
    details: [
      "Artemis II connects launch systems, crew operations, lunar navigation, heat-shield data, and recovery planning.",
      "The record gives the app a strong science milestone with a clear location and rich imagery.",
      "It also pairs naturally with a source-backed credibility label because NASA publishes mission media directly.",
    ],
    category: "Science",
    subcategory: "Human spaceflight",
    region: "North America",
    country: "United States",
    date: "2026-04-01",
    location: [28.57, -80.65],
    signal: "Lunar mission",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Source-backed",
    metrics: [
      { label: "Mission", value: "Artemis II" },
      { label: "Vehicle", value: "Orion" },
      { label: "Profile", value: "Moon" },
    ],
    timeline: [
      { label: "Launch", text: "Coverage centers on crewed launch, flight day updates, and lunar flyby operations." },
      { label: "Return", text: "Recovery and mission data become the next science and engineering focus." },
    ],
    sources: [
      { label: "NASA Artemis II", url: "https://www.nasa.gov/mission/artemis-ii/" },
      { label: "Image source", url: commonsFilePage("Artemis II Launch (NHQ202604010238).jpg") },
    ],
    image: image("Artemis II Launch (NHQ202604010238).jpg", "Artemis II launch from Kennedy Space Center", "NASA / Joel Kowsky via Wikimedia Commons"),
  },
  {
    id: "satellite-observation-global-monitoring",
    title: "Satellite observation expands world monitoring",
    summary:
      "Earth-observation tools continue to support climate analysis, night-light monitoring, environmental change detection, and emergency mapping.",
    whyItMatters:
      "Satellites make the globe itself a live data source. They turn remote change into visible evidence for policy, logistics, science, and response teams.",
    details: [
      "Satellite signals can support climate, agriculture, wildfire, flood, shipping, and urban-growth layers.",
      "For WorldScope, this is a meta-feature: the same interface that shows events can later show observed data layers.",
      "Remote sensing also helps verify stories when ground access is limited or dangerous.",
    ],
    category: "Science",
    subcategory: "Earth observation",
    region: "Global",
    country: "Global",
    date: "2026-04-19",
    location: [0, 0],
    signal: "Planetary monitoring",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Derived brief",
    metrics: [
      { label: "Layer type", value: "Remote" },
      { label: "Use cases", value: "6+" },
      { label: "Best view", value: "Globe" },
    ],
    timeline: [
      { label: "Observe", text: "Satellites capture recurring measurements across oceans, cities, forests, and ice." },
      { label: "Analyze", text: "Derived products support decisions long after the first image is collected." },
    ],
    sources: [
      { label: "NASA Earthdata", url: "https://www.earthdata.nasa.gov/" },
      { label: "Image source", url: commonsFilePage("ISS066-E-72815 - View of Earth.jpg") },
    ],
    image: image("ISS066-E-72815 - View of Earth.jpg", "Earth photographed from the International Space Station", "NASA via Wikimedia Commons"),
  },
  {
    id: "tokyo-robotics-care-automation",
    title: "Care robotics and automation scale in Japan",
    summary:
      "Japan's aging society keeps robotics, assistive devices, logistics automation, and hospital workload reduction in focus.",
    whyItMatters:
      "Demographic pressure changes the value of automation. Robots are not just factory tools when health systems need mobility support and routine task relief.",
    details: [
      "The app can connect robotics to labor shortages, elder care, safety, hospital logistics, and public trust.",
      "Japan is a useful marker because it combines advanced manufacturing, robotics research, and one of the world's clearest aging curves.",
      "The signal should sit under technology but remain tied to social and health filters.",
    ],
    category: "Technology",
    subcategory: "Robotics",
    region: "Asia",
    country: "Japan",
    date: "2026-04-13",
    location: [35.68, 139.65],
    signal: "Aging society",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Derived brief",
    metrics: [
      { label: "Use setting", value: "Care" },
      { label: "Pressure", value: "Labor" },
      { label: "Adoption", value: "Pilots" },
    ],
    timeline: [
      { label: "Pilots", text: "Hospitals and care networks test robots for mobility, logistics, and staff support." },
      { label: "Scale", text: "Successful tools move from labs into operational care settings." },
    ],
    sources: [
      { label: "Japan Ministry of Economy, Trade and Industry", url: "https://www.meti.go.jp/english/" },
      { label: "Image source", url: commonsFilePage("Humanoid robot at Science Square Tsukuba 3.jpg") },
    ],
    image: image("Humanoid robot at Science Square Tsukuba 3.jpg", "Humanoid robot displayed at Science Square Tsukuba", "Syced via Wikimedia Commons"),
  },
  {
    id: "nairobi-climate-youth-innovation",
    title: "Nairobi adaptation and youth innovation converge",
    summary:
      "Cities across Africa are combining climate adaptation needs with fast-growing startup, research, and youth-innovation ecosystems.",
    whyItMatters:
      "Development stories are not only about risk. Local innovators often solve climate, mobility, finance, health, and logistics problems first.",
    details: [
      "Nairobi makes a strong regional marker because climate adaptation, mobile finance, youth enterprise, and urban growth overlap.",
      "The signal can support future filters for local solutions, civic technology, and adaptation finance.",
      "It helps the site avoid treating Africa only through crisis categories.",
    ],
    category: "Social",
    subcategory: "Urban innovation",
    region: "Africa",
    country: "Kenya",
    date: "2026-04-19",
    location: [-1.29, 36.82],
    signal: "Local problem-solving",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Derived brief",
    metrics: [
      { label: "Urban theme", value: "Youth" },
      { label: "Climate link", value: "Adapt" },
      { label: "Region", value: "Africa" },
    ],
    timeline: [
      { label: "Demand", text: "Climate and urban needs create pressure for practical local tools." },
      { label: "Build", text: "Startup and civic networks turn constraints into services and field experiments." },
    ],
    sources: [
      { label: "UN-Habitat", url: "https://unhabitat.org/" },
      { label: "Image source", url: commonsFilePage("Nairobi, Kenya (52558702102).jpg") },
    ],
    image: image("Nairobi, Kenya (52558702102).jpg", "Street and market activity in Nairobi Kenya", "Wikimedia Commons contributor photo"),
  },
  {
    id: "berlin-energy-transition-debate",
    title: "Energy transition debate stays active in Berlin",
    summary:
      "European capitals remain key centers for debates over energy prices, industrial competitiveness, emissions policy, and household affordability.",
    whyItMatters:
      "Climate policy becomes durable only when it can hold together consumers, manufacturers, fiscal policy, grid upgrades, and emissions commitments.",
    details: [
      "Germany is a useful lens because industrial competitiveness and energy transition goals are often debated together.",
      "The record connects politics to power prices, manufacturing strategy, and public consent.",
      "It pairs well with the EU court signal as a broader Europe policy cluster.",
    ],
    category: "Political",
    subcategory: "Energy policy",
    region: "Europe",
    country: "Germany",
    date: "2026-04-19",
    location: [52.52, 13.4],
    signal: "Policy balance",
    trend: "Watch",
    urgency: "Medium",
    confidence: "Derived brief",
    metrics: [
      { label: "Policy axis", value: "Energy" },
      { label: "Public issue", value: "Prices" },
      { label: "Industry", value: "Manufacturing" },
    ],
    timeline: [
      { label: "Debate", text: "Energy prices and climate targets remain linked in public policy." },
      { label: "Decision", text: "Infrastructure, subsidies, and rules determine the transition pace." },
    ],
    sources: [
      { label: "European Commission energy", url: "https://energy.ec.europa.eu/" },
      { label: "Image source", url: commonsFilePage("Berlin - 0266 - 16052015 - Brandenburger Tor.jpg") },
    ],
    image: image("Berlin - 0266 - 16052015 - Brandenburger Tor.jpg", "Brandenburg Gate in Berlin", "Pierre-Selim Huard via Wikimedia Commons"),
  },
  {
    id: "sao-paulo-urban-affordability",
    title: "Urban affordability pressure rises in Sao Paulo",
    summary:
      "City-level cost pressure interacts with inflation, transport costs, housing demand, and labor mobility in major metro areas.",
    whyItMatters:
      "Affordability shapes where people can work, study, start businesses, and access health care. It is one of the most direct ways macro conditions become daily life.",
    details: [
      "The signal gives the app a South America social-economic marker that is not only climate or commodities.",
      "Useful fields include rent pressure, commute burden, wage growth, public transport, and informal housing risk.",
      "Urban affordability is also a political signal because public response often determines trust in local institutions.",
    ],
    category: "Economic",
    subcategory: "Urban affordability",
    region: "South America",
    country: "Brazil",
    date: "2026-04-19",
    location: [-23.55, -46.63],
    signal: "Cost pressure",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Watchlist",
    metrics: [
      { label: "City scale", value: "Metro" },
      { label: "Pressure", value: "Housing" },
      { label: "Link", value: "Transit" },
    ],
    timeline: [
      { label: "Pressure", text: "Local prices and transport costs squeeze household options." },
      { label: "Response", text: "Housing supply, zoning, subsidies, and transit capacity shape outcomes." },
    ],
    sources: [
      { label: "World Bank urban development", url: "https://www.worldbank.org/en/topic/urbandevelopment" },
      { label: "Image source", url: commonsFilePage("MTST - ABr-Masp 2014.jpg") },
    ],
    image: image("MTST - ABr-Masp 2014.jpg", "Urban housing protest scene in Sao Paulo Brazil", "Agencia Brasil via Wikimedia Commons"),
  },
  {
    id: "singapore-port-automation",
    title: "Port automation sharpens regional trade flow",
    summary:
      "Automated scheduling, berth allocation, customs checks, and truck dispatch are becoming central to port efficiency in major trade hubs.",
    whyItMatters:
      "Ports are physical bottlenecks for the global economy. Small gains in dwell time can change freight reliability, inventory planning, emissions, and regional competitiveness.",
    details: [
      "Singapore is a strong marker because it sits at the intersection of shipping density, digital systems, and regional trade.",
      "Port automation also shows how AI and logistics can reduce friction without looking like a consumer app.",
      "This signal can later support an arcs feature that connects trade lanes between ports.",
    ],
    category: "Technology",
    subcategory: "Trade systems",
    region: "Asia",
    country: "Singapore",
    date: "2026-04-01",
    location: [1.35, 103.82],
    signal: "Trade optimization",
    trend: "Rising",
    urgency: "Medium",
    confidence: "Derived brief",
    metrics: [
      { label: "System", value: "Port" },
      { label: "Benefit", value: "Flow" },
      { label: "Mode", value: "Maritime" },
    ],
    timeline: [
      { label: "Congestion", text: "Dense vessel traffic keeps port orchestration strategically important." },
      { label: "Automation", text: "Scheduling and dispatch systems reduce wait time and operational friction." },
    ],
    sources: [
      { label: "Maritime and Port Authority of Singapore", url: "https://www.mpa.gov.sg/" },
      { label: "Image source", url: commonsFilePage("Anchored vessels queueing to enter the Port of Singapore.jpg") },
    ],
    image: image(
      "Anchored vessels queueing to enter the Port of Singapore.jpg",
      "Satellite image of vessels queueing near the Port of Singapore",
      "Copernicus Sentinel-2 via Wikimedia Commons",
    ),
  },
]
