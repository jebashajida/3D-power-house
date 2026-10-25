// Equipment identities and narration scripts. The supplied GLB is not modified.
export const EQUIPMENT = [
  {
    "id": "switchgear",
    "name": "MV switchgear",
    "zone": "Switchgear hall",
    "summary": "Feeder switching and protection cabinets.",
    "narration": "This is the medium voltage switchgear. These cabinets contain equipment for switching, protecting, and isolating electrical feeders. The front panels provide an operator interface. This model is for visual learning, not for operating real switchgear.",
    "audio": "audio/switchgear.mp3"
  },
  {
    "id": "meter",
    "name": "Protection relay and meter display",
    "zone": "Switchgear front panel",
    "summary": "A close-up introduction to the cabinet display.",
    "narration": "This is the protection relay and meter display on the switchgear. In a real installation, the display can show electrical measurements, alarms, and protection status. This scene has no live electrical readings. The display is a visual representation.",
    "audio": "audio/meter.mp3"
  },
  {
    "id": "indoor-transformer",
    "name": "Dry transformer",
    "zone": "Equipment bay",
    "summary": "Changes voltage for the facility electrical supply.",
    "narration": "This is the indoor dry transformer. Transformers change alternating current from one voltage level to another. A dry type transformer uses solid insulation rather than an oil filled tank. The enclosure represents a protected transformer assembly.",
    "audio": "audio/indoor-transformer.mp3"
  },
  {
    "id": "control-desk",
    "name": "Protection and SCADA desk",
    "zone": "Control aisle",
    "summary": "Monitoring, alarms and station supervision.",
    "narration": "This is the protection and SCADA control desk. Operators use this type of workstation to view equipment status, measurements, and alarms. The screens in this walkthrough are illustrative, and are not connected to a live station.",
    "audio": "audio/control-desk.mp3"
  },
  {
    "id": "battery",
    "name": "DC battery bank",
    "zone": "Battery alcove",
    "summary": "Stored energy for control and protection circuits.",
    "narration": "This is the station battery bank. It stores energy for direct current control and protection circuits. In a real substation, a correctly designed battery system can keep essential protection functions available when the normal alternating current supply is lost.",
    "audio": "audio/battery.mp3"
  },
  {
    "id": "cable-tray",
    "name": "Overhead cable trays",
    "zone": "Ceiling zone",
    "summary": "Supported routes for power and control cables.",
    "narration": "These are overhead cable trays. They support and organize cable runs above the floor. Power, control, and communication cables require suitable routing and separation. The arrangement shown here is a simplified visual example.",
    "audio": "audio/cable-tray.mp3"
  },
  {
    "id": "safety-station",
    "name": "Safety station",
    "zone": "Entrance area",
    "summary": "The illustrated emergency equipment point.",
    "narration": "This is the safety station near the entrance. The model includes an extinguisher and an eyewash point. Their placement and suitability in a real facility require a site specific safety assessment. This virtual display is not emergency response training.",
    "audio": "audio/safety-station.mp3"
  },
  {
    "id": "extinguisher",
    "name": "Fire extinguisher",
    "zone": "Safety station",
    "summary": "Illustrative emergency equipment.",
    "narration": "This is the model fire extinguisher. Real electrical installations require appropriate fire protection and trained personnel. The extinguisher shown is a visual placeholder and does not specify a suitable agent or operating procedure.",
    "audio": "audio/extinguisher.mp3"
  },
  {
    "id": "eyewash",
    "name": "Eyewash point",
    "zone": "Safety station",
    "summary": "Illustrative emergency rinsing equipment.",
    "narration": "This is the eyewash point shown in the safety station. It represents emergency rinsing equipment. Actual selection, location, and use must follow the site safety plan. This model does not provide first aid instructions.",
    "audio": "audio/eyewash.mp3"
  },
  {
    "id": "door",
    "name": "Personnel entrance door",
    "zone": "Main entrance",
    "summary": "The animated entry to the power house.",
    "narration": "This is the personnel entrance door. It opens when you enter this virtual walkthrough. Walk through the doorway to visit the main control aisle and indoor equipment. Use the entrance shortcut to return here at any time.",
    "audio": "audio/door.mp3"
  },
  {
    "id": "building",
    "name": "Power house structure",
    "zone": "Main building",
    "summary": "The original enterable building and interior.",
    "narration": "This is the power house building. It shelters the switchgear, control desk, transformer, and battery area. The scene is an illustrative layout, not a verified engineering design. You can enter through the front doorway and explore the equipment.",
    "audio": "audio/building.mp3"
  },
  {
    "id": "trench",
    "name": "Indoor cable trench",
    "zone": "Floor zone",
    "summary": "Covered cable routes through the building.",
    "narration": "This is an indoor cable trench. Covered trenches provide routes for electrical and control cables beneath the walking surface. The trench in this model is a simplified visual representation.",
    "audio": "audio/trench.mp3"
  },
  {
    "id": "yard-foundations",
    "name": "Concrete foundations and gravel",
    "zone": "Outdoor substation",
    "summary": "The base and equipment support surfaces.",
    "narration": "This is the foundation and gravel area of the supplied substation model. Concrete bases support equipment and structures. The surrounding surface is represented as a simplified yard. It is not a verified grounding or civil design.",
    "audio": "audio/yard-foundations.mp3",
    "sourceName": "Concrete foundations and gravel"
  },
  {
    "id": "yard-building",
    "name": "Control building",
    "zone": "Outdoor substation",
    "summary": "The building included in your original substation model.",
    "narration": "This is the control building from your supplied substation model. In a real station, a control building houses monitoring and protection systems. This particular imported building is an exterior visual assembly. The separate main power house is the enterable room.",
    "audio": "audio/yard-building.mp3",
    "sourceName": "Control building"
  },
  {
    "id": "yard-transformer-01",
    "name": "Transformer 01",
    "zone": "Outdoor substation",
    "summary": "First outdoor transformer assembly.",
    "narration": "This is outdoor transformer number one. A power transformer changes the voltage between parts of an alternating current network. The model includes the tank, supporting structures, and external connections. It does not simulate a live transformer.",
    "audio": "audio/yard-transformer-01.mp3",
    "sourceName": "Transformer 01"
  },
  {
    "id": "yard-transformer-02",
    "name": "Transformer 02",
    "zone": "Outdoor substation",
    "summary": "Second outdoor transformer assembly.",
    "narration": "This is outdoor transformer number two. It represents another transformer in the station layout. Multiple transformers can serve separate circuits or provide capacity and redundancy, depending on the actual station design. No operating rating is inferred from this model.",
    "audio": "audio/yard-transformer-02.mp3",
    "sourceName": "Transformer 02"
  },
  {
    "id": "entry-frames",
    "name": "Transformer entry frames",
    "zone": "Outdoor substation",
    "summary": "Supports at the transformer connection area.",
    "narration": "These are the transformer entry frames. They support overhead connections and insulator assemblies near the transformers. The structure carries mechanical loads while the insulation separates energized conductors from the supporting metalwork.",
    "audio": "audio/entry-frames.mp3",
    "sourceName": "Transformer entry frames"
  },
  {
    "id": "gantries",
    "name": "Switchyard gantries",
    "zone": "Outdoor substation",
    "summary": "Structural supports across the outdoor switchyard.",
    "narration": "These are the switchyard gantries. They are structural frames that support overhead conductors and insulation assemblies. The open framework allows electrical connections to be arranged across the equipment bays.",
    "audio": "audio/gantries.mp3",
    "sourceName": "Switchyard gantries"
  },
  {
    "id": "conductors",
    "name": "Switchyard conductors",
    "zone": "Outdoor substation",
    "summary": "Electrical connection routes within the yard.",
    "narration": "These are the switchyard conductors. They represent the electrical connections between equipment in the outdoor station. Their exact voltage, current rating, and required clearances cannot be determined from this visual model.",
    "audio": "audio/conductors.mp3",
    "sourceName": "Switchyard conductors"
  },
  {
    "id": "disconnect-1",
    "name": "Disconnector bank 4.4 -4.25",
    "zone": "Outdoor substation",
    "summary": "First isolation-switch assembly.",
    "narration": "This is a disconnector bank. Disconnectors provide an isolation function within an electrical circuit. They are different from circuit breakers and must not be assumed to interrupt fault current. This introduction does not describe a switching procedure.",
    "audio": "audio/disconnect-1.mp3",
    "sourceName": "Disconnector bank 4.4 -4.25"
  },
  {
    "id": "disconnect-2",
    "name": "Disconnector bank 4.4 1.18",
    "zone": "Outdoor substation",
    "summary": "Second isolation-switch assembly.",
    "narration": "This is another disconnector bank in the yard. It represents the isolation section of an equipment bay. Isolation equipment is used under approved electrical operating procedures; clicking this model only plays an explanation.",
    "audio": "audio/disconnect-2.mp3",
    "sourceName": "Disconnector bank 4.4 1.18"
  },
  {
    "id": "breaker-1",
    "name": "Circuit breaker set 4.4",
    "zone": "Outdoor substation",
    "summary": "First outdoor circuit-breaker set.",
    "narration": "This is an outdoor circuit breaker set. A circuit breaker is designed to interrupt current within its specified ratings, including fault current when correctly applied. Protection relays can command a breaker to open. This model does not perform real switching.",
    "audio": "audio/breaker-1.mp3",
    "sourceName": "Circuit breaker set 4.4"
  },
  {
    "id": "disconnect-3",
    "name": "Disconnector bank 9.65 -4.25",
    "zone": "Outdoor substation",
    "summary": "Third isolation-switch assembly.",
    "narration": "This is a disconnector bank in the second equipment bay. It represents an isolation point within the station arrangement. Its appearance alone does not establish that any real circuit is safe to approach.",
    "audio": "audio/disconnect-3.mp3",
    "sourceName": "Disconnector bank 9.65 -4.25"
  },
  {
    "id": "disconnect-4",
    "name": "Disconnector bank 9.65 1.18",
    "zone": "Outdoor substation",
    "summary": "Fourth isolation-switch assembly.",
    "narration": "This is the second disconnector bank in this equipment bay. Its role is circuit isolation under the applicable design and operating procedures. The virtual component is for identification only.",
    "audio": "audio/disconnect-4.mp3",
    "sourceName": "Disconnector bank 9.65 1.18"
  },
  {
    "id": "breaker-2",
    "name": "Circuit breaker set 9.65",
    "zone": "Outdoor substation",
    "summary": "Second outdoor circuit-breaker set.",
    "narration": "This is the second outdoor circuit breaker set. It represents current interruption and protection equipment for another bay. The two breaker sets are separate selectable parts of your original model.",
    "audio": "audio/breaker-2.mp3",
    "sourceName": "Circuit breaker set 9.65"
  },
  {
    "id": "arresters",
    "name": "Yard surge arresters",
    "zone": "Outdoor substation",
    "summary": "Overvoltage protection equipment.",
    "narration": "These are surge arresters. They help protect electrical equipment from transient overvoltages, such as lightning and switching surges, by diverting surge current. They are not normal switching devices.",
    "audio": "audio/arresters.mp3",
    "sourceName": "Yard surge arresters"
  },
  {
    "id": "basin",
    "name": "Water basin",
    "zone": "Outdoor substation",
    "summary": "The basin represented in the source model.",
    "narration": "This is the water basin included in your supplied model. Its exact engineering purpose is not specified by the asset, so this walkthrough does not assume it is a fire water system or a transformer oil containment system.",
    "audio": "audio/basin.mp3",
    "sourceName": "Water basin"
  },
  {
    "id": "shelter",
    "name": "Open equipment shelter",
    "zone": "Outdoor substation",
    "summary": "An open-sided shelter at the yard edge.",
    "narration": "This is the open equipment shelter. It provides a roofed area in the source model. The intended use and the ratings of any sheltered equipment are not specified. You can walk around the outside to inspect its structure.",
    "audio": "audio/shelter.mp3",
    "sourceName": "Open equipment shelter"
  },
  {
    "id": "insulator-rack",
    "name": "Shelter adjacent insulator rack",
    "zone": "Outdoor substation",
    "summary": "Insulator assembly beside the shelter.",
    "narration": "This is the insulator rack beside the shelter. Insulators support electrical conductors while separating them electrically from supporting structures. This model illustrates the arrangement, not its tested insulation rating.",
    "audio": "audio/insulator-rack.mp3",
    "sourceName": "Shelter adjacent insulator rack"
  },
  {
    "id": "tower-west",
    "name": "Transmission tower west",
    "zone": "Outdoor substation",
    "summary": "The western transmission tower.",
    "narration": "This is the west transmission tower. Its steel framework supports overhead transmission conductors through insulation assemblies. Walk around the base or use overview mode to see the upper structure. In this virtual scene you are not entering a real energized site.",
    "audio": "audio/tower-west.mp3",
    "sourceName": "Transmission tower west"
  },
  {
    "id": "tower-east",
    "name": "Transmission tower east",
    "zone": "Outdoor substation",
    "summary": "The eastern transmission tower.",
    "narration": "This is the east transmission tower. It supports the overhead transmission route on the other side of the station. Look upward to see the tower framework and line connections, or switch to overview mode to inspect them from above.",
    "audio": "audio/tower-east.mp3",
    "sourceName": "Transmission tower east"
  },
  {
    "id": "pole-01",
    "name": "Distribution pole 01",
    "zone": "Outdoor substation",
    "summary": "First overhead distribution support.",
    "narration": "This is distribution pole number one. It supports the overhead distribution conductors and their insulation. It is a separate selectable component from the taller transmission towers.",
    "audio": "audio/pole-01.mp3",
    "sourceName": "Distribution pole 01"
  },
  {
    "id": "pole-02",
    "name": "Distribution pole 02",
    "zone": "Outdoor substation",
    "summary": "Second overhead distribution support.",
    "narration": "This is distribution pole number two. Together with the first pole, it supports the overhead distribution line span represented along the edge of the model.",
    "audio": "audio/pole-02.mp3",
    "sourceName": "Distribution pole 02"
  },
  {
    "id": "distribution-lines",
    "name": "Overhead distribution lines",
    "zone": "Outdoor substation",
    "summary": "The distribution conductor span.",
    "narration": "These are the overhead distribution lines. They represent conductors carrying electricity along a distribution route. This model does not specify their operating voltage or safe approach distance.",
    "audio": "audio/distribution-lines.mp3",
    "sourceName": "Overhead distribution lines"
  },
  {
    "id": "transmission-lines",
    "name": "Overhead transmission lines",
    "zone": "Outdoor substation",
    "summary": "The conductor spans between the towers.",
    "narration": "These are the overhead transmission lines. They represent the electrical path supported by the transmission towers. The curved spans illustrate suspended conductors; the scene does not calculate their mechanical loading or electrical clearances.",
    "audio": "audio/transmission-lines.mp3",
    "sourceName": "Overhead transmission lines"
  },
  {
    "id": "fence",
    "name": "Perimeter fencing",
    "zone": "Outdoor substation",
    "summary": "The modeled boundary of the switchyard.",
    "narration": "This is the perimeter fencing. A real station fence helps control access to electrical equipment. The virtual walkthrough uses simplified navigation and is not a demonstration of permitted access to an operating substation.",
    "audio": "audio/fence.mp3",
    "sourceName": "Perimeter fencing"
  },
  {
    "id": "walkways",
    "name": "Safety painted walkways",
    "zone": "Outdoor substation",
    "summary": "Marked paths within the supplied model.",
    "narration": "These are the painted walkways shown in the yard. They make the intended walking routes easier to recognize in the model. Painted markings alone do not establish safe access in a real electrical installation.",
    "audio": "audio/walkways.mp3",
    "sourceName": "Safety painted walkways"
  },
  {
    "id": "yard-safety",
    "name": "Yard lights and safety equipment",
    "zone": "Outdoor substation",
    "summary": "Outdoor lighting and safety fixtures.",
    "narration": "These are the yard lights and safety fixtures. Lighting helps personnel see equipment and routes. The source model groups these small items together, so they share this introduction.",
    "audio": "audio/yard-safety.mp3",
    "sourceName": "Yard lights and safety equipment"
  },
  {
    "id": "yard-trenches",
    "name": "Drainage and cable trenches",
    "zone": "Outdoor substation",
    "summary": "Ground-level service routes.",
    "narration": "These are the drainage and cable trenches included in the model. They represent below-ground or covered service routes. Their precise construction and separation requirements would be defined by the actual site design.",
    "audio": "audio/yard-trenches.mp3",
    "sourceName": "Drainage and cable trenches"
  }
]

export const EQUIPMENT_BY_ID = Object.fromEntries(EQUIPMENT.map((item) => [item.id, item]))
export const normalizeName = (name = "") => name.toLowerCase().replace(/[^a-z0-9]+/g, "")
export const YARD_EQUIPMENT = Object.fromEntries(EQUIPMENT.filter((item) => item.sourceName).map((item) => [normalizeName(item.sourceName), item.id]))
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`
