export const businessInfo = {
  name: 'D Best Electrical Service',
  owner: 'Samuel Ware',
  ownerTitle: 'Master Electrician & Owner',
  experienceYears: '15+',
  address: '1102 Dayna Dr, College Park, GA 30349, United States',
  phoneDisplay: '470-414-6473',
  phoneLink: 'tel:4704146473',
  website: 'https://www.dbestelectricalservice.com/',
  googleMapsLink: 'https://maps.app.goo.gl/yvRf5kjx2muvp5Yw9',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.671635829515!2d-84.41949808868465!3d33.58787397322417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f4fc98a753df63%3A0x169586612bd7982d!2sD%20Best%20Electrical%20Service!5e0!3m2!1sen!2sin!4v1791357236134!5m2!1sen!2sin',
  city: 'College Park',
  state: 'Georgia',
  hours: 'Monday - Friday: 8:00 AM - 6:00 PM | Saturday: By Appointment | Sunday: Closed',
  licenseStatus: 'Licensed Residential Electrical Contractor (Georgia)',
  insuranceStatus: 'Fully Insured with $1,000,000+ Commercial General Liability',
  warrantyPromise: '1-Year Workmanship Warranty on All Labor & Installations',
  estimatePolicy: 'Clear upfront diagnostic fee, 100% credited toward repair upon approval',
};

export interface TechnicalStandard {
  label: string;
  detail: string;
}

export interface CustomServiceCta {
  headline: string;
  subheadline: string;
  buttonText: string;
  sidebarTip: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  primaryKeyword: string;
  pagePurpose: string;
  targetAnchorText: string;
  icon: string;
  searchIntent: string;
  targetQueryFocus: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  overview: string;
  technicalStandards: TechnicalStandard[];
  customCta: CustomServiceCta;
  problems: { title: string; description: string }[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
  gallery?: string[];
}

export const services: ServiceData[] = [
  {
    slug: 'electrical-installation-in-college-park-ga',
    title: 'Dedicated Circuit & Electrical Installation',
    shortTitle: 'Electrical Installation',
    primaryKeyword: 'Dedicated Circuit & Electrical Installation College Park GA',
    pagePurpose: 'Dedicated 120V/240V circuits for heavy appliances, EV charger feeds, subpanels, and room addition rough-ins.',
    targetAnchorText: 'Dedicated Circuit & Electrical Installation in College Park',
    icon: 'Plug',
    searchIntent: 'Residential rough-in, new appliance power & additions',
    targetQueryFocus: 'Dedicated circuits, appliance power, room addition wiring',
    shortDescription:
      'Code-compliant installation of dedicated appliance circuits, room additions, subpanels, and residential electrical systems.',
    metaTitle: 'Dedicated Circuit & Electrical Installation in College Park, GA | D Best',
    metaDescription: 'Code-compliant dedicated circuits (EV, dryer, range), subpanels, and room addition electrical installation in College Park, GA. Master Electrician Samuel Ware.',
    heroImage:
      'https://images.pexels.com/photos/4981793/pexels-photo-4981793.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt:
      'Electrician wearing safety gear installing wiring in a new building',
    technicalStandards: [
      { label: 'Code Compliance', detail: 'NEC Article 334 (NM-B Cable) & Article 314 Box Fill Calculations' },
      { label: 'Hardware Standard', detail: 'Specification-grade copper conductors & heavy-duty screw terminals' },
      { label: 'Permit & Inspection', detail: 'Fulton County / College Park municipal building permit coordination' }
    ],
    customCta: {
      headline: 'Planning an Electrical Installation or Home Addition?',
      subheadline: 'Speak directly with Master Electrician Samuel Ware to discuss circuit sizing, load demands, and code requirements. Clear written estimates upfront.',
      buttonText: 'Discuss Your Installation: 470-414-6473',
      sidebarTip: 'Never tap heavy appliances into existing general-purpose lighting circuits. Dedicated circuits prevent nuisance breaker tripping.'
    },
    overview:
      'Whether adding an appliance that demands high-amperage power, finishing a basement, or wiring an addition, proper electrical installation requires calculating continuous loads and sizing conductors according to National Electrical Code (NEC) standards. At D Best Electrical Service, Master Electrician Samuel Ware installs dedicated circuits, subpanels, and branch wiring with mechanical screw terminals and clean routing that stands the test of time.',
    problems: [
      {
        title: 'Dedicated Circuits for High-Draw Appliances',
        description:
          'Modern appliances such as electric ranges (40A/50A), clothes dryers (30A), heat pumps, and workshop tools require dedicated branch circuits to prevent conductor overheating and nuisance trips.',
      },
      {
        title: 'Room Additions & Remodel Rough-In',
        description:
          'When walls are opened for renovations, we design and rough-in code-compliant circuit layouts, calculating gang box fill volume (NEC 314.16) and installing properly spaced receptacles.',
      },
      {
        title: 'Subpanel Additions for Detached Structures',
        description:
          'For detached garages, workshops, or basement suites, we install subpanels with isolated neutral and ground bus bars (NEC 250.32) to supply local power without overloading main panels.',
      },
      {
        title: 'Safe Device & Receptacle Terminations',
        description:
          'We replace degraded push-in backstab connections with mechanical screw-terminal pigtails inside junction boxes, eliminating high-resistance hot spots that cause intermittent power loss.',
      },
    ],
    process: [
      {
        title: 'Project Consultation & Load Calculation',
        description:
          'Call Samuel Ware directly to review the equipment or addition. We determine electrical load demands and confirm existing service capacity.',
      },
      {
        title: 'On-Site Routing & Code Planning',
        description:
          'We evaluate framing pathways, attic/crawlspace access, and permit requirements in College Park and Fulton County.',
      },
      {
        title: 'Precision Installation & Circuit Testing',
        description:
          'We pull certified copper NM-B cable, secure boxes with proper structural bracing, verify mechanical terminal torque, and test polarity and ground continuity.',
      },
    ],
    faqs: [
      {
        question: 'Do you install dedicated circuits for new appliances?',
        answer:
          'Yes. We install dedicated 120V and 240V circuits for ranges, clothes dryers, microwaves, water heaters, and HVAC equipment, sizing wire gauges and breakers strictly to manufacturer specifications.',
      },
      {
        question: 'Do home electrical installations in College Park require permits?',
        answer:
          'Yes. Major new branch circuits, subpanels, and room addition wiring require municipal building permits. We pull required permits with the City of College Park or Fulton County and coordinate inspections.',
      },
      {
        question: 'How do you determine if my existing panel can handle a new circuit?',
        answer:
          'During our on-site evaluation, Samuel Ware inspects your main breaker rating, physical bus bar slots, and calculated household load to verify safe capacity before adding new circuits.',
      },
      {
        question: 'Do you offer a warranty on new electrical installations?',
        answer:
          'Yes. All labor and installations are protected by our 1-Year Workmanship Warranty. If any issue arises from our craft within 12 months, we fix it at zero cost.',
      },
    ],
    relatedServices: [
      'electrical-wiring-rewiring-in-college-park-ga',
      'electrical-panel-services-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'indoor-lighting-installation-in-college-park-ga',
    ],
  },
  {
    slug: 'electrical-repairs-troubleshooting-in-college-park-ga',
    title: 'Electrical Repairs & Troubleshooting',
    shortTitle: 'Electrical Repairs & Troubleshooting',
    primaryKeyword: 'Electrical Repairs & Troubleshooting College Park GA',
    pagePurpose: 'Diagnostic troubleshooting and repair of dead outlets, flickering lights, open neutrals, and active electrical hazards.',
    targetAnchorText: 'Electrical Repairs & Troubleshooting in College Park',
    icon: 'Wrench',
    searchIntent: 'Electrical problem diagnosis and repair',
    targetQueryFocus: 'Dead outlets, flickering lights, tripping breakers, burning smells',
    shortDescription:
      'Systematic diagnosis and durable repair of dead outlets, flickering circuits, tripping breakers, and hidden electrical faults.',
    metaTitle: 'Electrical Repairs & Troubleshooting in College Park, GA | D Best',
    metaDescription: 'Fast, diagnostic electrical repairs and troubleshooting in College Park, GA. Resolving dead circuits, flickering lights, and burning smells. Master Electrician Samuel Ware.',
    heroImage:
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt:
      'Hand of electrician working on a circuit breaker panel with colorful wires',
    technicalStandards: [
      { label: 'Diagnostic Tools', detail: 'Calibrated digital multimeters, receptacle tension meters, circuit analyzers' },
      { label: 'Common Root Causes', detail: 'Back-stabbed push-in terminal failures, open neutrals, hidden junction shorts' },
      { label: 'Testing Protocol', detail: '80% continuous load testing & ground impedance verification' }
    ],
    customCta: {
      headline: 'Have an Active Electrical Problem or Dead Outlets?',
      subheadline: 'Call Samuel Ware for systematic troubleshooting. 100% of our diagnostic assessment fee is credited toward your repair upon approval.',
      buttonText: 'Book Diagnostic Service: 470-414-6473',
      sidebarTip: 'If you notice an outlet feels warm to the touch or smells like burning plastic, turn off its breaker immediately to prevent an electrical fire.'
    },
    overview:
      'Electrical problems like intermittent power, flickering light fixtures, or dead receptacles are symptoms of hidden electrical faults that require systematic diagnostic tracing. A quick superficial fix often leaves dangerous loose connections or open neutrals unaddressed inside finished walls. Master Electrician Samuel Ware uses precision testing instruments to isolate the exact point of failure and executes durable, code-compliant repairs.',
    problems: [
      {
        title: 'Dead Outlets & Open Neutral Circuits',
        description:
          'When outlets lose power while their breaker remains ON, the issue is typically a broken splice, open neutral, or failed back-stabbed connection upstream on the daisy-chained circuit. We trace and rebuild the connection with secure side-screws.',
      },
      {
        title: 'Breakers Tripping Under Everyday Load',
        description:
          'Breakers that trip repeatedly indicate a thermal overload, a localized short circuit, or internal breaker fatigue. We measure continuous branch amperage to identify whether loads need balancing or conductors require repair.',
      },
      {
        title: 'Flickering Lights & Voltage Fluctuations',
        description:
          'Lights that dim or pulse when major appliances start often point to shared neutral line resistance or a loose main panel termination. We inspect circuit paths and torque panel lugs to correct manufacturer specifications.',
      },
      {
        title: 'Warm Switchplates or Buzzing Outlets',
        description:
          'Buzzing noises or warm cover plates indicate electrical arcing across deteriorated contacts. We safely isolate power, replace damaged receptacles or switches, and inspect wire insulation for thermal degradation.',
      },
      {
        title: 'Burning Plastic Odor & Discolored Receptacles',
        description:
          'A burnt smell or brown scorch marks around outlet slots are critical warning signs of severe terminal overheating. Turn off the breaker immediately and contact Samuel Ware for priority daytime repair.',
      },
    ],
    process: [
      {
        title: 'Initial Intake & Pattern Review',
        description:
          'When you call, you speak directly with Samuel Ware. We ask about the specific devices affected, when the fault occurs, and any unusual odors or sounds.',
      },
      {
        title: 'Meter Diagnostics & Circuit Tracing',
        description:
          'On-site, we use digital multimeters and circuit analyzers to test voltage drop, trace branch conductors, and isolate open splices inside junction boxes.',
      },
      {
        title: 'Code-Compliant Mechanical Repair',
        description:
          'We replace failed components with specification-grade devices, secure wire splices with rated wire nuts, and load-test the circuit under full operational draw.',
      },
    ],
    faqs: [
      {
        question: 'How does your diagnostic fee work for electrical repairs?',
        answer:
          'We charge a clear, flat-rate fee to troubleshoot and identify the root cause of your problem. When you approve the repair with us, 100% of that diagnostic fee is credited directly toward your total job cost.',
      },
      {
        question: 'Why do all the outlets in one room go dead at the same time?',
        answer:
          'Residential branch circuits are wired in series from one box to the next. If a wire connection fails at the first outlet on the run, every outlet downstream loses power. We locate the primary failure point and rebuild the connection.',
      },
      {
        question: 'Is it dangerous if an outlet smells like burning fish or plastic?',
        answer:
          'Yes. Electrical wire insulation and receptacle plastics release a distinct fishy or acrid chemical smell when overheating from arcing or loose terminal screws. Turn off power to that circuit at the breaker immediately and call us.',
      },
      {
        question: 'Can you repair old circuit breakers that will not reset?',
        answer:
          'If a breaker trips immediately when switched ON, there is an active dead short or ground fault on the circuit, or the breaker mechanism has failed. We test the line to pinpoint the fault before safely replacing the breaker.',
      },
    ],
    relatedServices: [
      'circuit-breaker-services-in-college-park-ga',
      'electrical-safety-inspections-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'electrical-wiring-rewiring-in-college-park-ga',
    ],
  },
  {
    slug: 'electrical-wiring-rewiring-in-college-park-ga',
    title: 'Electrical Wiring & Whole-Home Rewiring',
    shortTitle: 'Wiring & Rewiring',
    primaryKeyword: 'Electrical Rewiring College Park GA',
    pagePurpose: 'Replacing ungrounded 2-prong cloth wiring, aluminum wire remediation, whole-house copper rewiring, and new branch circuits.',
    targetAnchorText: 'Electrical Wiring & Whole-Home Rewiring in College Park',
    icon: 'Cable',
    searchIntent: 'Old wiring replacement and new circuits',
    targetQueryFocus: '2-prong ungrounded wire replacement, knob-and-tube, cloth wiring, aluminum wire mitigation',
    shortDescription:
      'Replacing aging, ungrounded cloth cables and aluminum wiring with modern copper branch circuits and dedicated appliance lines.',
    metaTitle: 'Electrical Wiring & Whole-Home Rewiring in College Park, GA | D Best',
    metaDescription: 'Whole-home rewiring and ungrounded cloth/aluminum wire remediation in College Park, GA. Code-compliant copper circuits and dual AFCI/GFCI protection.',
    heroImage:
      'https://images.pexels.com/photos/3615735/pexels-photo-3615735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt:
      'Close-up of exposed electrical wiring in wall sockets ready for installation',
    technicalStandards: [
      { label: 'Conductor Standard', detail: '90°C-rated copper NM-B (12/2 & 14/2 AWG) branch cabling' },
      { label: 'Aluminum Remediation', detail: 'Torque-calibrated AlumiConn mechanical lugs & Copalum methods' },
      { label: 'Installation Technique', detail: 'Minimally invasive crawlspace and attic fishing to preserve drywall' }
    ],
    customCta: {
      headline: 'Need Older Wiring Replaced or Modern Grounding Added?',
      subheadline: 'Schedule a residential wiring assessment with Samuel Ware. We modernize older South Metro homes with durable copper and full code compliance.',
      buttonText: 'Schedule Wiring Inspection: 470-414-6473',
      sidebarTip: 'Ungrounded 2-prong outlets leave sensitive computers and appliances vulnerable to power surges. Modern 3-prong grounded wiring protects your devices.'
    },
    overview:
      'Many classic mid-century and historic residences throughout College Park and South Metro Atlanta still rely on original ungrounded two-wire cloth cable, ungrounded two-prong outlets, or deteriorating aluminum branch circuits from the 1960s and 70s. These aging wiring assemblies lack the dedicated equipment grounding conductors required by modern electronics. Master Electrician Samuel Ware modernizes residential wiring using minimally invasive cable fishing methods that preserve your finished walls.',
    problems: [
      {
        title: 'Ungrounded 2-Prong Receptacles',
        description:
          'Older cloth-jacketed NM cable lacks an equipment ground wire, exposing sensitive electronics to surge damage and creating shock hazards in kitchens and bathrooms. We pull grounded 3-wire copper cables or install AFCI/GFCI protection.',
      },
      {
        title: 'Brittle & Cracking Cloth Insulation',
        description:
          'Decades of thermal cycling dry out rubberized cloth insulation, causing it to flake and expose bare copper conductors inside junction boxes and attics. We replace deteriorated runs with 90°C-rated modern Romex NM-B.',
      },
      {
        title: '1960s–1970s Aluminum Branch Circuit Wiring',
        description:
          'Aluminum branch wiring expands and contracts at different rates than brass terminal screws, causing loose connections and oxidation fire hazards. We remediate aluminum circuits using code-approved AlumiConn mechanical connectors.',
      },
      {
        title: 'Severely Overloaded Shared Circuits',
        description:
          'Older homes often share a single 15-amp circuit across multiple bedrooms and living spaces. We run dedicated 20-amp circuits to separate heavy loads and eliminate voltage drops.',
      },
    ],
    process: [
      {
        title: 'Whole-Home Wiring Evaluation',
        description:
          'We inspect accessible wiring in your panel, crawlspace, and attic to determine conductor type, insulation health, and grounding integrity.',
      },
      {
        title: 'Minimally Invasive Cable Routing',
        description:
          'Samuel Ware fishes new copper NM-B cable through framing bays and structural cavities, minimizing sheetrock cuts and protecting your architectural finishes.',
      },
      {
        title: 'Box Termination & Continuity Verification',
        description:
          'Every branch circuit is terminated in grounded junction boxes with secure side-screws, tested for polarity and ground impedance, and labeled at the main panel.',
      },
    ],
    faqs: [
      {
        question: 'Do you have to tear down walls to rewire an older home?',
        answer:
          'No. In the vast majority of South Metro Atlanta homes, we route new copper wiring through crawlspaces, attics, and basement joists, fishing cables down wall cavities with minimal sheetrock disruption.',
      },
      {
        question: 'Can I replace my 2-prong outlets with 3-prong outlets without rewiring?',
        answer:
          'Simply putting a 3-prong outlet on an ungrounded 2-wire circuit without a ground creates an illegal open ground. Code permits installing a GFCI receptacle labeled "No Equipment Ground" for shock protection, but a dedicated ground wire is required for full surge protection.',
      },
      {
        question: 'How can I tell if my home has aluminum wiring?',
        answer:
          'Homes built between 1965 and 1973 often have aluminum branch wiring. You can check the wire jacket for markings like "AL" or "ALUMINUM", or have Samuel Ware perform a panel inspection to verify your conductor materials.',
      },
      {
        question: 'How long does a partial or whole-house rewiring project take?',
        answer:
          'Targeted circuit additions or kitchen rewiring usually take 1 to 2 days, while full whole-home rewiring typically requires 3 to 5 business days. We provide a clear project schedule before beginning.',
      },
    ],
    relatedServices: [
      'electrical-installation-in-college-park-ga',
      'electrical-panel-services-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'electrical-safety-inspections-in-college-park-ga',
    ],
  },
  {
    slug: 'electrical-panel-services-in-college-park-ga',
    title: 'Electrical Panel Upgrades & Replacement',
    shortTitle: 'Panel Upgrades & Replacement',
    primaryKeyword: 'Electrical Panel Upgrade College Park GA',
    pagePurpose: '100A to 200A service upgrades, replacing obsolete split-bus/fuse panels, formal NEC 220 load calculations, and Georgia Power utility coordination.',
    targetAnchorText: 'Electrical Panel Upgrades & Replacement in College Park',
    icon: 'LayoutGrid',
    searchIntent: 'Electrical panel upgrade and replacement',
    targetQueryFocus: '100A to 200A service upgrade, obsolete fuse box/split-bus replacement, load calculation',
    shortDescription:
      'Upgrading outdated 60A/100A service panels to modern 200A systems with NEC load calculations and Georgia Power coordination.',
    metaTitle: 'Electrical Panel Upgrades & Replacement in College Park, GA | D Best',
    metaDescription: '100-amp to 200-amp electrical panel upgrades and breaker box replacement in College Park, GA. NEC Article 220 load calculations and city permits guaranteed.',
    heroImage:
      'https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt:
      'Close-up of an organized circuit breaker panel featuring color-coded electrical wiring',
    technicalStandards: [
      { label: 'Load Calculation', detail: 'NEC Article 220 Standard / Optional Residential Load Sizing' },
      { label: 'Hardware Spec', detail: '200A 22,000 AIC Square D QO or Eaton BR main breaker panels' },
      { label: 'Grounding Electrode', detail: 'Dual 8-foot copper ground rods (>=6ft apart) + water service bonding' },
      { label: 'Utility Coordination', detail: 'Georgia Power meter disconnect and municipal permit inspection' }
    ],
    customCta: {
      headline: 'Need a 200-Amp Panel Upgrade or Outdated Panel Replaced?',
      subheadline: 'Consult directly with Master Electrician Samuel Ware for a comprehensive load calculation and one-day panel replacement with full municipal permitting.',
      buttonText: 'Request Panel Assessment: 470-414-6473',
      sidebarTip: 'Federal Pacific Stab-Lok and Zinsco panels have documented breaker trip failure rates. Upgrading to a modern panel is one of the highest-impact safety upgrades you can make.'
    },
    overview:
      'Your main electrical panel is the heart of your home distribution system. Outdated 60-amp or 100-amp panels, obsolete fuse boxes, and problematic legacy panels (like Federal Pacific Stab-Lok or Zinsco) cannot safely support modern HVAC heat pumps, electric vehicle chargers, and modern kitchen appliances. Master Electrician Samuel Ware conducts formal NEC Article 220 load calculations and installs heavy-duty 200-amp service panels with full Georgia Power utility coordination and municipal inspection approvals.',
    problems: [
      {
        title: 'Panel at Maximum Capacity with No Free Slots',
        description:
          'When a panel has no physical breaker spaces left, homeowners are tempted to use hazardous tandem breakers on non-rated bus bars. We upgrade to 40-circuit 200-amp panels with ample space for future home additions.',
      },
      {
        title: 'Obsolete Fuse Boxes & Split-Bus Panels',
        description:
          'Older homes with screw-in glass fuses or split-bus panels lack a single main shutoff disconnect, violating modern safety standards and causing homeowners insurance surcharges.',
      },
      {
        title: 'Recalled Federal Pacific & Zinsco Panels',
        description:
          'Extensive independent testing has demonstrated that Federal Pacific Stab-Lok and Zinsco breakers fail to trip during overcurrent events, creating significant fire hazards. We safely replace these units with modern UL-listed panels.',
      },
      {
        title: 'Subpanel Installations for Garages & Additions',
        description:
          'Adding a workshop, detached garage, or finished basement requires dedicated circuit distribution. We install code-compliant subpanels with properly sized feeder conductors and isolated neutrals.',
      },
      {
        title: 'Main Lugs Overheating or Bus Bar Corrosion',
        description:
          'Moisture intrusion through exterior meter sockets can corrode internal panel bus bars. We replace damaged enclosures and re-torque connections to exact manufacturer specifications.',
      },
    ],
    process: [
      {
        title: 'NEC Article 220 Demand Load Calculation',
        description:
          'We evaluate square footage, general lighting loads, small appliance circuits, and major HVAC/cooking appliances to mathematically determine the exact required service ampacity.',
      },
      {
        title: 'Utility Coordination & Permitting',
        description:
          'We pull municipal permits with the local building department and coordinate scheduling with Georgia Power for meter socket disconnect and same-day reconnection.',
      },
      {
        title: 'Panel Installation & Grounding Electrodes',
        description:
          'Samuel Ware installs the new 200A panel, connects dual 8-foot copper ground rods, bonds water service piping, tests every branch circuit under load, and labels the panel directory.',
      },
    ],
    faqs: [
      {
        question: 'How do I know what panel size my home needs?',
        answer:
          'We calculate your exact electrical demand in accordance with NEC Article 220 guidelines. Most modern single-family homes with central heat pumps, electric dryers, and modern appliances require a 200-amp service panel to safely accommodate current and future electrical loads.',
      },
      {
        question: 'How long does a panel replacement take?',
        answer:
          'A standard residential panel upgrade is completed in a single day. Power is safely turned off in the morning, the new panel and grounding system are installed, and power is restored by afternoon.',
      },
      {
        question: 'Will Georgia Power be involved in my panel upgrade?',
        answer:
          'Yes. Upgrading your service entrance requires coordinating with Georgia Power to disconnect power at the meter or overhead drop and reinstall the meter once our work is completed and inspected.',
      },
      {
        question: 'Do you install whole-home surge protection with panel upgrades?',
        answer:
          'Yes. Modern NEC regulations require surge protective devices (Type 2 SPD) at main panels. We install heavy-duty surge protectors to safeguard your HVAC systems, smart appliances, and televisions against voltage spikes.',
      },
    ],
    relatedServices: [
      'circuit-breaker-services-in-college-park-ga',
      'electrical-installation-in-college-park-ga',
      'electrical-wiring-rewiring-in-college-park-ga',
      'electrical-safety-inspections-in-college-park-ga',
    ],
  },
  {
    slug: 'circuit-breaker-services-in-college-park-ga',
    title: 'Circuit Breaker Diagnostics & Replacement',
    shortTitle: 'Circuit Breaker Services',
    primaryKeyword: 'Circuit Breaker Replacement College Park GA',
    pagePurpose: 'Diagnosing tripping breakers (thermal overload vs short-circuit vs ground-fault), replacing worn breakers, bus stab inspection, and AFCI retrofits.',
    targetAnchorText: 'Circuit Breaker Diagnostics & Replacement in College Park',
    icon: 'ToggleLeft',
    searchIntent: 'Breaker tripping and replacement',
    targetQueryFocus: 'Frequent breaker trips, buzzing breaker panels, tandem breaker replacements, AFCI/GFCI',
    shortDescription:
      'Diagnosing tripping breakers, inspecting bus bar contacts, and replacing failed or obsolete breakers with genuine OEM components.',
    metaTitle: 'Circuit Breaker Diagnostics & Replacement in College Park, GA | D Best',
    metaDescription: 'Expert circuit breaker replacement and tripping diagnostics in College Park, GA. OEM breakers (Square D, Eaton, Siemens) and bus stab inspection.',
    heroImage:
      'https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt: 'Focused electrician adjusting circuit breaker panel',
    technicalStandards: [
      { label: 'Diagnostic Metric', detail: 'Branch circuit amperage verification against 80% continuous breaker rating' },
      { label: 'Component Quality', detail: 'Manufacturer-matched OEM breakers (Square D, Eaton, Siemens)' },
      { label: 'Fault Protection', detail: 'Dual-function AFCI/GFCI breakers meeting NEC 210.8 & 210.12' }
    ],
    customCta: {
      headline: 'Breaker Keeps Tripping or Buzzing Inside the Box?',
      subheadline: 'Do not force a tripped breaker ON. Call Samuel Ware to diagnose the root cause — whether it is an overload, short circuit, or failing breaker.',
      buttonText: 'Get Breaker Repaired: 470-414-6473',
      sidebarTip: 'Never tape or wedge a breaker handle in the ON position. Breakers trip to prevent internal wires from overheating inside your walls.'
    },
    overview:
      'Circuit breakers are thermal-magnetic safety devices designed to protect branch wiring by opening circuits before excessive current causes insulation melting or electrical fires. If a breaker trips repeatedly, feels hot to the touch, or fails to snap firmly into the ON position, the circuit demands immediate technical evaluation. Master Electrician Samuel Ware tests actual circuit amperage draw, inspects panel bus bar stabs, and installs genuine OEM replacement breakers.',
    problems: [
      {
        title: 'Breaker Immediately Trips When Reset',
        description:
          'A breaker that trips the instant it is switched ON indicates a direct dead short or ground fault on the line. We use insulation resistance meters to isolate the fault before resetting.',
      },
      {
        title: 'Breaker Trips After 10 to 30 Minutes of Use',
        description:
          'Delayed tripping is the hallmark of a thermal overload, where total connected appliance wattage exceeds the continuous 80% rating of the circuit. We balance loads across phases.',
      },
      {
        title: 'Buzzing Sounds or Thermal Discoloration at the Breaker',
        description:
          'An audible hum or heat around a breaker indicates poor mechanical contact between the breaker clip and the panel bus bar, which can melt bus bar stabs if left uncorrected.',
      },
      {
        title: 'Upgrading Standard Breakers to Dual-Function AFCI/GFCI',
        description:
          'Modern residential electrical codes require Arc-Fault Circuit Interrupters (AFCI) in bedrooms and living areas to detect dangerous sparking, and GFCI in wet locations. We install dual-function units.',
      },
    ],
    process: [
      {
        title: 'Current Measurement Under Load',
        description:
          'We use true-RMS clamp meters to measure actual continuous amperage draw on the circuit while appliances are active, determining whether the breaker is overloaded.',
      },
      {
        title: 'Physical Bus Bar Stab Inspection',
        description:
          'We remove the breaker and inspect the copper or aluminum bus bar stab for pitting, corrosion, or arcing that could compromise the connection.',
      },
      {
        title: 'OEM Replacement & Trip Testing',
        description:
          'We replace damaged units with exact manufacturer-specified breakers (Square D QO, Eaton BR, Siemens), verify terminal lug torque, and test trip function.',
      },
    ],
    faqs: [
      {
        question: 'Can I replace a 15-amp breaker with a 20-amp breaker to stop tripping?',
        answer:
          'No! This is a dangerous code violation. A 15-amp breaker protects 14 AWG wire. Installing a 20-amp breaker on 14 AWG wire allows conductors to overheat inside walls without tripping, creating an extreme fire hazard.',
      },
      {
        question: 'Why does my breaker buzz when I run my microwave or air conditioner?',
        answer:
          'A slight electromagnetic hum under heavy load is common, but loud buzzing or sizzling indicates high electrical resistance or loose clip tension on the panel bus bar. Samuel Ware inspects the connection to prevent bus bar damage.',
      },
      {
        question: 'What is the difference between an AFCI and a GFCI breaker?',
        answer:
          'A GFCI breaker protects people against electrical shock by detecting small current leakages to ground. An AFCI breaker protects property against electrical fires by detecting dangerous electrical arcing from damaged or pinched cords.',
      },
      {
        question: 'Do you carry replacement breakers on your service truck?',
        answer:
          'Yes. Our service truck is stocked with authentic OEM breakers for major panel brands including Square D (QO and Homeline), Eaton (BR and CH), Siemens, and GE.',
      },
    ],
    relatedServices: [
      'electrical-panel-services-in-college-park-ga',
      'electrical-repairs-troubleshooting-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'electrical-safety-inspections-in-college-park-ga',
    ],
  },
  {
    slug: 'outlet-switch-installation-in-college-park-ga',
    title: 'Outlet & Switch Installation (GFCI & Dimmers)',
    shortTitle: 'Outlets & Switches',
    primaryKeyword: 'Outlet & Switch Installation College Park GA',
    pagePurpose: 'Installing wet-location GFCI protection (NEC 210.8), Tamper-Resistant outlets (NEC 406.12), smart dimmers, and fixing loose back-stabs.',
    targetAnchorText: 'GFCI Outlet & Switch Installation in College Park',
    icon: 'ToggleLeft',
    searchIntent: 'New outlets, switches and GFCI',
    targetQueryFocus: 'Kitchen/bathroom GFCI outlets, tamper-resistant receptacles, dimmer switches',
    shortDescription:
      'Installing tamper-resistant GFCI outlets, modern rocker switches, smart dimmers, and dedicated appliance receptacles.',
    metaTitle: 'Outlet & Switch Installation in College Park, GA | GFCI & Dimmers',
    metaDescription: 'Professional GFCI outlet, tamper-resistant receptacle, and smart switch installation in College Park, GA. Eliminating loose connections safely.',
    heroImage:
      'https://images.pexels.com/photos/5691494/pexels-photo-5691494.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt: 'Close-up of a modern wall socket installation in a home',
    technicalStandards: [
      { label: 'Shock Prevention', detail: 'NEC 210.8 GFCI protection in kitchens, bathrooms, garages, and outdoors' },
      { label: 'Child Safety', detail: 'Tamper-resistant shuttered receptacles (NEC 406.12)' },
      { label: 'Connection Quality', detail: 'Side-screw terminal torque with pigtails; zero back-stab push-ins' }
    ],
    customCta: {
      headline: 'Need New Outlets, GFCI Protection, or Modern Switches?',
      subheadline: 'Upgrade your home contact points safely with Master Electrician Samuel Ware. Specification-grade hardware and guaranteed clean workmanship.',
      buttonText: 'Book Receptacle Installation: 470-414-6473',
      sidebarTip: 'GFCI outlets should be tested monthly using their TEST/RESET buttons. If pressing TEST does not cut power, the internal sensing mechanism has failed.'
    },
    overview:
      'Receptacles and wall switches are the most frequently used electrical components in any home. Outdated, loose receptacles that fail to hold appliance plugs securely, ungrounded 2-prong outlets, and missing GFCI safety protection in wet areas present real fire and shock hazards. Master Electrician Samuel Ware installs specification-grade tamper-resistant receptacles, code-mandated GFCI devices, rocker switches, and LED-compatible dimmers.',
    problems: [
      {
        title: 'Missing GFCI Protection in Kitchens & Bathrooms',
        description:
          'Modern electrical codes (NEC 210.8) strictly mandate Ground Fault Circuit Interrupter (GFCI) protection within 6 feet of sinks, on countertops, and in garages. We install tamper-resistant GFCI receptacles to eliminate shock hazards.',
      },
      {
        title: 'Loose Plugs Falling Out of Worn Outlets',
        description:
          'Worn internal brass contact blades cause plugs to sag or slip loose, generating micro-arcing and heat. We replace worn receptacles with heavy-duty specification-grade outlets.',
      },
      {
        title: 'Upgrading Old Toggle Switches to Rocker Dimmers',
        description:
          'We replace dated toggle switches with modern rocker paddle switches and smart dimmers engineered for LED bulbs without buzzing or flickering.',
      },
      {
        title: 'Adding Dedicated 240V Outlets for Dryers or EV',
        description:
          'Heavy appliances require dedicated NEMA receptacles (e.g. NEMA 14-30 or 14-50) wired with correct gauge copper cable and dedicated breakers.',
      },
    ],
    process: [
      {
        title: 'Device & Location Planning',
        description:
          'We review your outlet and switch requirements, check circuit load capacity, and identify locations requiring GFCI or tamper-resistant protection.',
      },
      {
        title: 'Side-Screw Pigtail Installation',
        description:
          'We strictly avoid push-in backstab terminals. All devices are installed using copper wire pigtails and mechanical side-screws torqued to manufacturer specifications.',
      },
      {
        title: 'Ground & Polarity Verification',
        description:
          'Every installed outlet is tested with an electrical circuit analyzer to verify correct polarity, ground continuity, and GFCI trip response time.',
      },
    ],
    faqs: [
      {
        question: 'Where does the electrical code require GFCI outlets?',
        answer:
          'Under current NEC standards, GFCI protection is required in bathrooms, kitchens (all countertop receptacles), laundry areas, garages, unfinished basements, crawlspaces, and outdoor locations.',
      },
      {
        question: 'Why do plugs fall out of my older outlets?',
        answer:
          'Over years of plugging and unplugging appliances, the internal metal tension springs fatigue and lose their grip. This loose contact creates electrical resistance and fire hazards. Replacing the receptacle restores safe tension.',
      },
      {
        question: 'Can you install smart switches if my switch box has no neutral wire?',
        answer:
          'Most modern smart switches require a neutral conductor (white wire). If your home has switch loops without a neutral, Samuel Ware can pull a neutral conductor or recommend specialized smart dimmers designed for no-neutral applications.',
      },
      {
        question: 'What are tamper-resistant outlets?',
        answer:
          'Tamper-resistant receptacles feature internal spring-loaded shutters that block keys, hairpins, and paperclips from entering the slots, only opening when a two-prong electrical plug is inserted simultaneously. They are required by NEC 406.12.',
      },
    ],
    relatedServices: [
      'electrical-installation-in-college-park-ga',
      'indoor-lighting-installation-in-college-park-ga',
      'circuit-breaker-services-in-college-park-ga',
      'electrical-repairs-troubleshooting-in-college-park-ga',
    ],
  },
  {
    slug: 'indoor-lighting-installation-in-college-park-ga',
    title: 'Indoor Lighting Installation & Recessed LEDs',
    shortTitle: 'Indoor Lighting',
    primaryKeyword: 'Indoor Lighting Installation College Park GA',
    pagePurpose: 'Recessed canless LED wafer installation, chandeliers, pendant lights, under-cabinet lighting, and dimmer switch wiring.',
    targetAnchorText: 'Indoor Lighting Installation & Recessed LEDs in College Park',
    icon: 'Lightbulb',
    searchIntent: 'Recessed lighting, chandeliers & indoor fixture installation',
    targetQueryFocus: 'Wafer LED recessed lights, heavy chandelier bracing, dimmer switch wiring',
    shortDescription:
      'Installing energy-efficient LED recessed lighting, chandeliers, under-cabinet fixtures, and multi-switch dimming controls.',
    metaTitle: 'Indoor Lighting Installation in College Park, GA | Recessed LEDs',
    metaDescription: 'Custom indoor lighting and recessed wafer LED installation in College Park, GA. Chandelier ceiling box bracing, dimmer circuits, and accent lighting.',
    heroImage:
      'https://images.pexels.com/photos/7518747/pexels-photo-7518747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt: 'Modern living room with stylish interior lighting fixtures',
    technicalStandards: [
      { label: 'Fixture Rating', detail: 'IC-rated, airtight LED recessed wafer fixtures safe for insulation contact' },
      { label: 'Heavy Fixture Support', detail: 'Reinforced steel ceiling-joist braces rated for 50+ lb chandeliers' },
      { label: 'Dimming Control', detail: 'Electronic low-voltage (ELV) dimmers engineered to prevent LED buzz and flicker' }
    ],
    customCta: {
      headline: 'Planning Recessed LED Lighting or Chandelier Installation?',
      subheadline: 'Transform your living spaces with quiet, energy-efficient illumination. Discuss layout options and fixture bracing with Samuel Ware.',
      buttonText: 'Discuss Lighting Layout: 470-414-6473',
      sidebarTip: 'Mixing non-dimmable LED bulbs with standard incandescent dimmer switches is the leading cause of buzzing and strobe effects. Matching dimmers to LED drivers ensures smooth dimming.'
    },
    overview:
      'Modern indoor lighting elevates living comfort, accents architectural features, and significantly lowers monthly power bills. Installing ultra-thin recessed LED lighting, chandeliers, or under-cabinet accent lights requires careful circuit load calculations, proper ceiling joist load support, and electronic dimming controls. Master Electrician Samuel Ware designs and installs clean, flicker-free indoor lighting solutions tailored to your home layout.',
    problems: [
      {
        title: 'Dark Living Spaces with No Overhead Lighting',
        description:
          'Many older College Park homes were built with switch-controlled floor lamps and zero overhead lighting. We install wafer-thin LED recessed lighting arrays without cutting destructive access holes in finished ceilings.',
      },
      {
        title: 'Heavy Chandelier Installation on Inadequate Boxes',
        description:
          'Hanging heavy glass or metal chandeliers on standard plastic ceiling boxes risks catastrophic ceiling collapse. We install heavy-duty metal joist brackets rated to support 50+ pounds safely.',
      },
      {
        title: 'Flickering or Buzzing LED Dimmers',
        description:
          'Legacy dimmer switches designed for incandescent bulbs cause modern LEDs to buzz, hum, or flicker at low brightness. We install matched electronic low-voltage (ELV) dimmers that deliver smooth, quiet dimming.',
      },
      {
        title: 'Under-Cabinet Kitchen Accent Lighting',
        description:
          'We install discreet low-profile LED task lighting beneath kitchen cabinetry, eliminating countertop shadows with concealed switch wiring.',
      },
    ],
    process: [
      {
        title: 'Lighting Layout & Circuit Load Review',
        description:
          'We review your space, measure ceiling heights, calculate circuit wattage loads, and design a balanced fixture spacing layout.',
      },
      {
        title: 'Clean Cable Fishing & Box Bracing',
        description:
          'We fish copper conductors through joist cavities using precision hole saws, install IC-rated airtight fixtures, and brace heavy fixture boxes directly to framing joists.',
      },
      {
        title: 'Switching & Dimmer Integration',
        description:
          'We wire 3-way or 4-way multi-location switches, install matched LED dimmers, and verify silent, flicker-free performance across all light levels.',
      },
    ],
    faqs: [
      {
        question: 'Can you install recessed lighting in rooms with no attic above?',
        answer:
          'Yes. We use ultra-thin canless LED wafer lights that measure less than an inch thick. They fit directly inside standard sheetrock ceilings with integrated spring clips, requiring no bulky metal housing cans.',
      },
      {
        question: 'Why do my new LED lights flicker when I dim them?',
        answer:
          'Flickering occurs when older incandescent-style dimmers are used with LED drivers, or when non-dimmable LED bulbs are installed. Installing an LED-rated digital dimmer completely eliminates this issue.',
      },
      {
        question: 'Can you wire light switches in multiple doorways for the same room?',
        answer:
          'Yes. We install 3-way and 4-way switching circuits that allow you to control your room lighting from two, three, or more wall locations conveniently.',
      },
      {
        question: 'Are your recessed light fixtures safe to contact attic insulation?',
        answer:
          'Yes. We exclusively install IC-rated (Insulation Contact) and airtight fixtures that are certified safe for direct contact with blown-in or fiberglass attic insulation.',
      },
    ],
    relatedServices: [
      'ceiling-fan-installation-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'outdoor-lighting-installation-in-college-park-ga',
      'electrical-installation-in-college-park-ga',
    ],
  },
  {
    slug: 'outdoor-lighting-installation-in-college-park-ga',
    title: 'Outdoor Lighting & Security Illumination',
    shortTitle: 'Outdoor Lighting',
    primaryKeyword: 'Outdoor Lighting Installation College Park GA',
    pagePurpose: 'Exterior security floodlights, motion sensors, landscape illumination, and weatherproof in-use GFCI receptacles.',
    targetAnchorText: 'Outdoor Lighting & Security Illumination in College Park',
    icon: 'Sun',
    searchIntent: 'Exterior security, landscape & floodlighting',
    targetQueryFocus: 'Motion floodlights, landscape pathway lighting, weatherproof exterior GFCI',
    shortDescription:
      'Installing weather-sealed exterior security floodlights, landscape lighting, and extra-duty weatherproof receptacles.',
    metaTitle: 'Outdoor Lighting & Security Illumination in College Park, GA | D Best',
    metaDescription: 'Security floodlights, landscape illumination, and weatherproof exterior lighting installation in College Park, GA. Durable wet-location rated wiring.',
    heroImage:
      'https://images.pexels.com/photos/4933643/pexels-photo-4933643.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt: 'House exterior with illuminated outdoor pathway and landscape lighting',
    technicalStandards: [
      { label: 'Weather Protection', detail: 'NEMA 3R/4 wet-location enclosures with extra-duty in-use bubble covers' },
      { label: 'Underground Wiring', detail: 'Direct-burial UF-B cable installed at code-mandated burial depths' },
      { label: 'Safety Circuit', detail: 'Dedicated GFCI circuit protection to prevent water-induced ground faults' }
    ],
    customCta: {
      headline: 'Enhance Home Security & Nighttime Curb Appeal',
      subheadline: 'Durable, weather-sealed exterior fixtures and motion sensors installed with master-level attention to safety. Get an upfront estimate today.',
      buttonText: 'Plan Exterior Lighting: 470-414-6473',
      sidebarTip: 'Standard flip-lids on outdoor outlets do not protect against rain while cords are plugged in. Extra-duty in-use bubble covers keep wet weather out 24/7.'
    },
    overview:
      'Exterior electrical systems must withstand Georgia humidity, heavy rainstorms, and intense seasonal heat. Outdoor lighting that uses improper indoor boxes or lacks dedicated GFCI protection creates severe shock and corrosion hazards. Master Electrician Samuel Ware installs commercial-grade, weather-rated security floodlights, low-voltage landscape lighting, and extra-duty weatherproof receptacles.',
    problems: [
      {
        title: 'Dark Property Perimeters & Driveways',
        description:
          'Dark entryways and yards leave homes vulnerable. We install dual-head motion-activated LED security floodlights with wide-angle detection to illuminate driveways and walkways automatically.',
      },
      {
        title: 'Water Intrusion Tripping Outdoor Breakers',
        description:
          'Older outdoor fixtures with degraded rubber gaskets allow rain inside, causing immediate GFCI ground faults. We replace compromised units with sealed, NEMA-rated weatherproof enclosures.',
      },
      {
        title: 'Architectural Landscape & Pathway Illumination',
        description:
          'We install low-voltage landscape lighting transformers, direct-burial cabling, and brass pathway fixtures to highlight gardens and walkways safely.',
      },
      {
        title: 'Exterior Receptacles Missing In-Use Covers',
        description:
          'NEC code requires extra-duty "in-use" bubble covers for exterior outlets to maintain moisture protection even when cords are plugged in. We replace flat flap covers with code-compliant housings.',
      },
    ],
    process: [
      {
        title: 'Exterior Assessment & Circuit Planning',
        description:
          'We inspect your outdoor perimeter, identify mounting locations for security floodlights or landscape lights, and locate dedicated GFCI power sources.',
      },
      {
        title: 'Weatherproof Box & Conduit Installation',
        description:
          'We mount gasketed metallic or heavy PVC boxes, pull UF-B direct-burial cable at proper burial depths, and seal wall penetrations against pest and water entry.',
      },
      {
        title: 'Sensor Calibration & Testing',
        description:
          'We calibrate motion sensor detection zones, program dusk-to-dawn photocells, and test GFCI shutoff response under simulated fault conditions.',
      },
    ],
    faqs: [
      {
        question: 'Are your outdoor lighting installations fully weatherproof?',
        answer:
          'Yes. We strictly use wet-location-rated fixtures, silicone-gasketed weatherproof junction boxes, and extra-duty in-use bubble covers engineered to keep heavy rains out of electrical connections.',
      },
      {
        question: 'Can you install motion-sensor lights where no exterior fixture currently exists?',
        answer:
          'Yes. We can fish power from an interior circuit, install a weatherproof exterior junction box on your brick, siding, or soffit, and mount high-output motion floodlights.',
      },
      {
        question: 'What is the advantage of low-voltage landscape lighting?',
        answer:
          'Low-voltage (12V) landscape lighting operates via a step-down transformer, making it exceptionally safe around children and pets while providing warm, energy-efficient illumination for pathways and gardens.',
      },
      {
        question: 'Do exterior outlets require dedicated GFCI protection?',
        answer:
          'Yes. The National Electrical Code requires all outdoor residential receptacles to have GFCI protection to immediately cut power if moisture creates a ground-fault leakage current.',
      },
    ],
    relatedServices: [
      'indoor-lighting-installation-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'electrical-safety-inspections-in-college-park-ga',
      'electrical-installation-in-college-park-ga',
    ],
  },
  {
    slug: 'ceiling-fan-installation-in-college-park-ga',
    title: 'Ceiling Fan Installation & Joist Mounting',
    shortTitle: 'Ceiling Fan Installation',
    primaryKeyword: 'Ceiling Fan Installation College Park GA',
    pagePurpose: 'Mounting UL-listed 70-lb dynamic load ceiling joist fan boxes, running dual-switch circuits, and installing high-ceiling downrods without wobble.',
    targetAnchorText: 'Ceiling Fan Installation & Joist Mounting in College Park',
    icon: 'Fan',
    searchIntent: 'Ceiling fan replacement & safe box bracing',
    targetQueryFocus: 'Fan-rated junction box, joist bracing, separate wall speed & light switch',
    shortDescription:
      'Safe ceiling fan mounting using heavy-duty steel joist braces, independent wall switch wiring, and dynamic blade balancing.',
    metaTitle: 'Ceiling Fan Installation & Mounting in College Park, GA | D Best',
    metaDescription: 'Wobble-free ceiling fan installation in College Park, GA. Heavy-duty joist-anchored support boxes, dual wall controls, and high-ceiling downrods.',
    heroImage:
      'https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt: 'Modern ceiling fan installed in a bedroom with natural light',
    technicalStandards: [
      { label: 'Structural Bracing', detail: 'UL-listed expandable steel fan braces anchored to framing (rated up to 70 lbs)' },
      { label: 'Independent Wiring', detail: '14/3 copper wiring for dual wall switch controls (fan speed + light kit)' },
      { label: 'Mechanical Balancing', detail: 'Dynamic blade balancing to eliminate high-speed wobble and bearing wear' }
    ],
    customCta: {
      headline: 'Need a Ceiling Fan Installed Safely and Securely?',
      subheadline: 'Never risk hanging a ceiling fan on an unrated light box. Samuel Ware installs heavy-duty joist braces for quiet, vibration-free operation.',
      buttonText: 'Book Fan Installation: 470-414-6473',
      sidebarTip: 'A ceiling fan that wobbles visibly at high speed is placing cyclical stress on its mounting hardware. Proper joist bracing and blade balancing eliminates vibration completely.'
    },
    overview:
      'Ceiling fans provide quiet, energy-efficient airflow that keeps Georgia homes comfortable year-round. However, standard ceiling light junction boxes are only rated for stationary fixtures of 6 to 15 pounds. Mounting a rotating fan to a standard light box risks fixture wobble, loose electrical connections, or catastrophic ceiling failure. Master Electrician Samuel Ware installs UL-listed expandable steel fan braces anchored directly to ceiling framing joists for absolute safety.',
    problems: [
      {
        title: 'Ceiling Fan Mounted to a Weak Light Box',
        description:
          'If your ceiling fan was installed on an unrated plastic or round pan box, it can vibrate loose and fall. We safely remove the fixture and install a heavy-duty steel fan brace rated for 70+ pounds.',
      },
      {
        title: 'Violent Wobbling at High Speed',
        description:
          'Wobbling is caused by unequal blade weights or uneven mounting angles. We align mounting brackets, secure downrods with lock pins, and dynamically balance blades using precision weights.',
      },
      {
        title: 'Pull Chain Inconvenience & Single Switch Limitation',
        description:
          'Tired of pulling chains or having lights turn off when you want only the fan running? We run 14/3 cabling to install dual wall switches that control fan speed and light brightness independently.',
      },
      {
        title: 'High-Ceiling Downrod Extensions',
        description:
          'Rooms with vaulted or two-story ceilings require extended downrods to position fans at optimal air circulation heights (8 to 9 feet from the floor). We handle high-ceiling mounting securely.',
      },
    ],
    process: [
      {
        title: 'Ceiling Framing & Box Assessment',
        description:
          'We inspect your existing junction box. If it is only a light fixture box, we remove it and install an expandable metal fan brace between ceiling joists.',
      },
      {
        title: 'Wiring & Dual Wall Switch Configuration',
        description:
          'We connect the motor, light kit, and ground conductors securely. Where requested, we pull additional conductors or install wireless wall controls for independent operation.',
      },
      {
        title: 'Precision Assembly & Dynamic Balancing',
        description:
          'We assemble blades with lock washers, verify blade pitch, and test operation at all speeds to ensure whisper-quiet, wobble-free airflow.',
      },
    ],
    faqs: [
      {
        question: 'Can you install a ceiling fan where only a light fixture existed before?',
        answer:
          'Yes. We replace the standard light box with a UL-listed, fan-rated steel brace that expands between ceiling joists without requiring attic access, creating a solid structural anchor.',
      },
      {
        question: 'Why does my ceiling fan wobble and click when running?',
        answer:
          'Clicking and wobbling happen when the ceiling box is loose against the joists, the downrod ball is not seated in the bracket groove, or the blades have slight weight imbalances. We diagnose and eliminate both mechanical issues.',
      },
      {
        question: 'Can you wire separate switches for the fan motor and light kit?',
        answer:
          'Yes. If your wall currently has a single switch, we can fish a 14/3 cable or install a dual-function control switch so you can operate the fan speed and light independently from the wall.',
      },
      {
        question: 'Do you assemble the ceiling fan or does it need to be pre-assembled?',
        answer:
          'We handle complete assembly and installation! You provide the fan in its box, and Samuel Ware takes care of unboxing, structural mounting, wiring, balancing, and testing.',
      },
    ],
    relatedServices: [
      'indoor-lighting-installation-in-college-park-ga',
      'outlet-switch-installation-in-college-park-ga',
      'electrical-repairs-troubleshooting-in-college-park-ga',
      'electrical-installation-in-college-park-ga',
    ],
  },
  {
    slug: 'electrical-safety-inspections-in-college-park-ga',
    title: 'Electrical Safety Inspections & Code Audits',
    shortTitle: 'Safety Inspections',
    primaryKeyword: 'Electrical Safety Inspection College Park GA',
    pagePurpose: 'Whole-home electrical audit, real estate buyer/seller code checks, grounding electrode testing, and insurance compliance reporting.',
    targetAnchorText: 'Electrical Safety Inspections & Code Audits in College Park',
    icon: 'ShieldCheck',
    searchIntent: 'Home electrical inspection',
    targetQueryFocus: 'Pre-purchase electrical audit, panel bus bar inspection, grounding verification',
    shortDescription:
      'Comprehensive whole-home electrical safety evaluations with detailed written reports outlining code compliance and hazards.',
    metaTitle: 'Electrical Safety Inspections & Code Audits in College Park, GA | D Best',
    metaDescription: 'Whole-home electrical safety inspections in College Park, GA. Panel condition, grounding electrode, and branch circuit audits with written code reports.',
    heroImage:
      'https://images.pexels.com/photos/32497160/pexels-photo-32497160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    heroAlt:
      'An electrician carefully examines a residential fuse box indoors, ensuring electrical safety and compliance',
    technicalStandards: [
      { label: 'System Audit', detail: 'Service drop, meter socket, panel bus bars, grounding electrode, and branch circuits' },
      { label: 'Diagnostic Testing', detail: 'Full receptacle polarity, open-ground detection, and GFCI/AFCI trip verification' },
      { label: 'Written Deliverable', detail: 'Prioritized written safety report categorizing urgent hazards vs code recommendations' }
    ],
    customCta: {
      headline: 'Buying a Home or Concerned About Electrical Safety?',
      subheadline: 'Get an honest, comprehensive electrical health check from Master Electrician Samuel Ware. No high-pressure sales — just clear facts in writing.',
      buttonText: 'Book Safety Inspection: 470-414-6473',
      sidebarTip: 'Home inspectors often note electrical concerns, but only a licensed electrical contractor can evaluate bus bar integrity, calculate load, and quote code repairs accurately.'
    },
    overview:
      'An electrical safety inspection is an engineering evaluation of your entire residential power infrastructure. General home inspectors often flag superficial symptoms, but only an experienced electrical professional can thoroughly evaluate main bus bar condition, verify equipment grounding conductor impedance, and assess panel safety. Master Electrician Samuel Ware delivers comprehensive, unbiased inspections with clear written reports.',
    problems: [
      {
        title: 'Buying an Older Home in South Metro Atlanta',
        description:
          'Before finalizing a home purchase, our inspection verifies whether the property has obsolete panels (Federal Pacific/Zinsco), ungrounded cloth wiring, or hidden DIY code violations.',
      },
      {
        title: 'Double-Tapped Breakers & Overloaded Panels',
        description:
          'Double-tapping occurs when two wires are forced under a single breaker screw not designed for two conductors, causing loose connections and arcing. We identify and document panel violations.',
      },
      {
        title: 'Missing or Compromised Grounding Electrodes',
        description:
          'Without driven copper ground rods and proper water pipe bonding, household electrical surges have no safe path into the earth. We test grounding electrode conductors for proper continuity.',
      },
      {
        title: 'Unprotected Outlets in Wet Locations',
        description:
          'We test all kitchen, bathroom, laundry, and outdoor receptacles to verify functional GFCI protection and identify illegal open-ground or reverse-polarity conditions.',
      },
    ],
    process: [
      {
        title: 'Service Entrance & Panel Audit',
        description:
          'We inspect overhead service drop attachments, meter socket condition, main panel bus bars, breaker sizing, and grounding electrode connections.',
      },
      {
        title: 'Room-by-Room Branch Circuit Testing',
        description:
          'We test receptacles across living spaces, bathrooms, and kitchens using circuit analyzers to verify polarity, ground continuity, and GFCI trip speeds.',
      },
      {
        title: 'Prioritized Written Safety Report',
        description:
          'Samuel Ware provides a written summary clearly distinguishing immediate fire and shock hazards from long-term recommended code improvements.',
      },
    ],
    faqs: [
      {
        question: 'How is an electrician inspection different from a standard home inspection?',
        answer:
          'Standard home inspectors review an entire house superficially and often flag vague electrical notes like "further evaluation recommended." Samuel Ware conducts an in-depth technical analysis of panel bus bars, conductor sizing, and grounding, and provides exact repair solutions.',
      },
      {
        question: 'When should I have an electrical safety inspection done?',
        answer:
          'We recommend inspections when buying or selling a home, after purchasing a property older than 30 years, before major renovations, or if you experience recurring electrical issues like flickering lights or buzzing breakers.',
      },
      {
        question: 'Do you give a written report after the inspection?',
        answer:
          'Yes. We provide a clear, easy-to-understand written report detailing all findings, categorized by immediate safety hazards versus recommended upgrades, complete with straightforward cost estimates.',
      },
      {
        question: 'Will you pressure me to do expensive repairs during the inspection?',
        answer:
          'Never. D Best Electrical Service was built on honest, transparent communication. Samuel Ware explains the exact safety implications of what was found so you can make informed decisions without high-pressure sales.',
      },
    ],
    relatedServices: [
      'electrical-panel-services-in-college-park-ga',
      'circuit-breaker-services-in-college-park-ga',
      'electrical-wiring-rewiring-in-college-park-ga',
      'electrical-repairs-troubleshooting-in-college-park-ga',
    ],
  },
];

export interface LocalProject {
  title: string;
  neighborhood: string;
  scope: string;
  challenge: string;
  solution: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface AvailableServiceItem {
  name: string;
  slug: string;
  context: string;
  anchorText?: string;
}

export interface ServiceAreaData {
  slug: string;
  name: string;
  cityName: string;
  primaryKeyword?: string;
  pagePurpose?: string;
  targetAnchorText?: string;
  county: string;
  distanceFromHq: string;
  typicalResponseTime: string;
  dispatchCorridors: string;
  serviceFocus: string;
  coverageNotes: string;
  primaryService: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  availableServicesList: AvailableServiceItem[];
  localProjects: LocalProject[];
  localFaqs: { question: string; answer: string }[];
  localTestimonial: {
    author: string;
    location: string;
    rating: number;
    quote: string;
    jobScope: string;
  };
}

export const serviceAreas: ServiceAreaData[] = [
  {
    slug: 'electrician-college-park-ga',
    name: 'College Park, GA',
    cityName: 'College Park',
    featuredCta: {
      headline: 'Need a Licensed Electrician in College Park, GA?',
      subheadline: 'Dispatched directly from 1102 Dayna Dr. 200A panel upgrades, ungrounded wiring fixes, and priority daytime hazard response by Master Electrician Samuel Ware.',
      buttonText: 'Call College Park Dispatch: 470-414-6473'
    },
    primaryKeyword: 'Electrician in College Park GA',
    pagePurpose: 'College Park Local Electrician Headquarters Hub: emergency dispatch, licensing, local permit compliance, and contractor credibility.',
    targetAnchorText: 'Local College Park Electrician Hub',
    county: 'Fulton & Clayton Counties',
    distanceFromHq: 'Headquarters Base (0 miles)',
    typicalResponseTime: '15 - 30 minutes',
    dispatchCorridors: 'Main St, Virginia Ave, Camp Creek Pkwy, Herschel Rd, I-85',
    serviceFocus: '200A panel upgrades for older homes, circuit breaker replacements, ungrounded wiring diagnostics, and rapid emergency power restoration.',
    coverageNotes: 'Dispatched directly from 1102 Dayna Dr. Priority daytime emergency response for active electrical hazards (sparking panels, burning smells, total power outages).',
    primaryService: 'electrical-panel-services-in-college-park-ga',
    description:
      'D Best Electrical Service is headquartered right here in College Park, GA at 1102 Dayna Dr. Led by Master Electrician Samuel Ware, we deliver safe, code-compliant residential electrical solutions tailored specifically to College Park homes — from historic properties near Main Street to mid-century ranches along Camp Creek. We specialize in 200-amp panel upgrades, circuit breaker replacements, ungrounded wiring fixes, and fast daytime hazard response.',
    metaTitle: 'Licensed Electrician in College Park, GA | D Best Electrical Service',
    metaDescription: 'Local licensed electrician headquartered in College Park, GA (1102 Dayna Dr). 200A panel upgrades, diagnostics, wiring, and inspections. Call Samuel Ware: 470-414-6473.',
    availableServicesList: [
      { name: 'Electrical Panel Upgrades (100A to 200A)', slug: 'electrical-panel-services-in-college-park-ga', anchorText: 'View College Park Electrical Panel Upgrades', context: 'Essential for College Park historic and mid-century homes adding modern HVAC, electric dryers, or renovated kitchens.' },
      { name: 'Circuit Breaker Diagnostics & Replacement', slug: 'circuit-breaker-services-in-college-park-ga', anchorText: 'View College Park Circuit Breaker Diagnostics & Replacement', context: 'Resolving frequently tripping breakers, buzzing breaker panels, and burnt main breaker contacts safely.' },
      { name: 'Residential Wiring & Grounding Modernization', slug: 'electrical-wiring-rewiring-in-college-park-ga', anchorText: 'View College Park Electrical Wiring & Rewiring Services', context: 'Upgrading older 2-prong ungrounded circuits to modern grounded copper with dual AFCI/GFCI protection.' },
      { name: 'Ceiling Fan & Heavy Fixture Installation', slug: 'ceiling-fan-installation-in-college-park-ga', anchorText: 'View College Park Ceiling Fan Joist Mounting Services', context: 'Installing heavy-duty fan-rated ceiling boxes anchored between ceiling joists for quiet, vibration-free operation.' },
      { name: 'Comprehensive Electrical Safety Inspections', slug: 'electrical-safety-inspections-in-college-park-ga', anchorText: 'View College Park Electrical Safety Inspections & Code Audits', context: 'Full inspection of panels, grounding electrodes, bonding, and branch circuits with transparent written findings.' },
      { name: 'Emergency Electrical Repairs & Troubleshooting', slug: 'electrical-repairs-troubleshooting-in-college-park-ga', anchorText: 'View College Park Electrical Repairs & Troubleshooting', context: 'Prompt diagnostics for dead circuits, buzzing switches, flickering lights, and active electrical hazards.' },
      { name: 'Dedicated Circuit & Appliance Installation', slug: 'electrical-installation-in-college-park-ga', anchorText: 'View College Park Dedicated Circuit Installation', context: 'High-amperage dedicated 240V circuits for EV chargers, ranges, dryers, and basement additions.' }
    ],
    localProjects: [
      {
        title: '200-Amp Main Service Panel Upgrade',
        neighborhood: 'Historic College Park / Near Main Street',
        scope: 'Full service panel replacement, grounding rod installation, and circuit relabeling.',
        challenge: 'An older split-bus panel was constantly tripping when central air and kitchen appliances ran simultaneously, posing an overheating risk.',
        solution: 'Installed a 200-amp Square D QO panel, installed two 8ft copper ground rods with continuous copper grounding conductor, labeled all branch circuits, and obtained City of College Park electrical permit.',
        outcome: 'Passed city building inspection on first review; eliminated breaker trips and provided safe power for future home renovations.',
        image: 'https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: '200-amp electrical panel installation in College Park home'
      },
      {
        title: 'Emergency Main Breaker Power Restoration',
        neighborhood: 'Dayna Dr / Camp Creek Area',
        scope: 'Emergency diagnostic and main breaker replacement.',
        challenge: 'Homeowner experienced partial phase blackout where 240V appliances and half the home outlets went dead after siding work compromised exterior wiring.',
        solution: 'Mr. Samuel Ware arrived promptly, traced the fault to a burnt main breaker contact, safely isolated power, replaced the damaged breaker, and coordinated with the power utility.',
        outcome: 'Power fully restored the same afternoon with zero secondary damage to household electronics.',
        image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Electrician replacing circuit breaker in residential panel'
      }
    ],
    localFaqs: [
      {
        question: 'How quickly can an electrician arrive in College Park?',
        answer: 'Because our headquarters is located at 1102 Dayna Dr in College Park, GA, our typical arrival time for scheduled appointments or daytime emergency calls is between 15 and 30 minutes.'
      },
      {
        question: 'Do panel upgrades in College Park require city permits?',
        answer: 'Yes. The City of College Park Building and Property Department requires permits for service panel replacements and major rewiring. D Best Electrical Service pulls all necessary permits and coordinates the municipal inspection so your installation is 100% code-compliant.'
      },
      {
        question: 'What are the most common electrical issues in College Park homes?',
        answer: 'Many College Park homes built between 1940 and 1970 still feature 100-amp panels, ungrounded 2-prong outlets, or overloaded circuits. We specialize in panel modernization, installing GFCI protection, and safe circuit extensions.'
      }
    ],
    localTestimonial: {
      author: 'Phillip Alexander',
      location: 'College Park, GA',
      rating: 5,
      quote: "Mr. Samuel Ware did a service call in College Park at my son's place. The job had a few extra issues of which he patiently traced down and repaired and he kindly explained what was going on and the likely causes. Mr. Ware was personable, professional and did an excellent repair job. 5 Stars in my book!",
      jobScope: 'Circuit Troubleshooting & Repair'
    }
  },
  {
    slug: 'electrician-union-city-ga',
    name: 'Union City, GA',
    cityName: 'Union City',
    featuredCta: {
      headline: 'Need Safe Appliance Circuits & Receptacles in Union City, GA?',
      subheadline: 'Arriving via South Fulton Pkwy. Code-compliant GFCI/AFCI upgrades, breaker diagnostics, and dedicated appliance circuits with transparent pricing.',
      buttonText: 'Book Union City Electrician: 470-414-6473'
    },
    county: 'Fulton County',
    distanceFromHq: '6.2 miles from College Park HQ',
    typicalResponseTime: '20 - 35 minutes',
    dispatchCorridors: 'South Fulton Pkwy, Roosevelt Hwy (US-29), Shannon Pkwy, Flat Shoals Rd',
    serviceFocus: 'Kitchen and bathroom GFCI upgrades, dedicated appliance circuits, circuit breaker replacements, and residential troubleshooting.',
    coverageNotes: 'Regularly servicing subdivisions along Shannon Parkway, South Fulton Parkway, and Flat Shoals. Transparent upfront diagnostic pricing credited 100% toward repair.',
    primaryService: 'outlet-switch-installation-in-college-park-ga',
    description:
      'Homeowners in Union City, Georgia trust D Best Electrical Service for dependable, residential electrical repairs and installations. We focus on real, practical solutions — including kitchen & bathroom GFCI upgrades, dedicated circuits for heavy appliances, breaker box replacements, and diagnostic troubleshooting. We offer prompt arrival windows via South Fulton Parkway and 100% transparent pricing.',
    metaTitle:
      'Electrician in Union City, GA | D Best Electrical Service',
    metaDescription:
      'Trusted residential electrician serving Union City, GA. Outlets, GFCI protection, breaker repairs, and dedicated circuits. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Outlet & GFCI Receptacle Upgrades', slug: 'outlet-switch-installation-in-college-park-ga', context: 'Bringing kitchens, bathrooms, and outdoor areas in Union City subdivisions up to modern NEC shock-prevention code.' },
      { name: 'Circuit Breaker Diagnostics & Replacement', slug: 'circuit-breaker-services-in-college-park-ga', context: 'Replacing worn, buzzing, or repeatedly tripping breakers with genuine OEM components.' },
      { name: 'Dedicated Heavy Appliance Circuits', slug: 'electrical-installation-in-college-park-ga', context: 'Dedicated 20A to 50A circuits for microwaves, dryers, water heaters, and HVAC equipment to prevent circuit overloads.' },
      { name: 'Ceiling Fan & Indoor Lighting Installation', slug: 'indoor-lighting-installation-in-college-park-ga', context: 'Upgrading older lighting fixtures to energy-efficient LED fixtures and mounting heavy ceiling fans securely.' },
      { name: 'Residential Electrical Safety Inspections', slug: 'electrical-safety-inspections-in-college-park-ga', context: 'Whole-house diagnostic review of load distribution, panel health, and grounding integrity.' }
    ],
    localProjects: [
      {
        title: 'Kitchen GFCI Receptacle Upgrade & Dedicated Circuit',
        neighborhood: 'Shannon Parkway Residential Corridor',
        scope: 'Installation of dual 20A kitchen small-appliance circuits and tamper-resistant GFCI outlets.',
        challenge: 'Homeowner could not operate microwave and countertop appliances simultaneously without tripping the breaker. Outlets near the kitchen sink lacked required GFCI ground-fault protection.',
        solution: 'Fished a new 12/2 NM-B copper cable from the main panel to the kitchen counter, installed Eaton tamper-resistant GFCI receptacles, and properly grounded the branch circuit.',
        outcome: 'Both appliances now run simultaneously with zero breaker trips; kitchen fully complies with current electrical safety codes.',
        image: 'https://images.pexels.com/photos/5691494/pexels-photo-5691494.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Installed GFCI outlet with tamper-resistant protection'
      },
      {
        title: 'Main Breaker Diagnosis & Power Restoration',
        neighborhood: 'Subdivision off Flat Shoals Rd',
        scope: 'Breaker box diagnostics, lug torque verification, and breaker replacement.',
        challenge: 'Master bedroom and exterior security lighting suddenly shut down. An audible humming sound was detected from the breaker box.',
        solution: 'Mr. Samuel Ware diagnosed a worn tandem breaker that had developed high contact resistance. Replaced with genuine OEM breaker, torqued lugs to manufacturer specifications, and load-tested all branch circuits.',
        outcome: 'Eliminated hazardous overheating risk, restored clean power to all circuits, and credited diagnostic fee directly to the repair bill.',
        image: 'https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Electrician inspecting residential circuit breaker panel'
      }
    ],
    localFaqs: [
      {
        question: 'Do you charge extra travel fees to come to Union City?',
        answer: 'No. Union City is within our core primary service area (just 6 miles from our Dayna Dr base). We do not charge travel surcharges within our core South Metro communities.'
      },
      {
        question: 'How does your diagnostic fee work for Union City homeowners?',
        answer: 'We charge a clear, flat-rate fee to inspect and troubleshoot your electrical issue. If you decide to move forward with the repair with us, 100% of that diagnostic fee is credited directly toward your total project cost.'
      },
      {
        question: 'What should I do if a circuit breaker in my Union City home keeps tripping?',
        answer: 'Never tape or force a tripped breaker in the "ON" position, as that can cause wiring inside the wall to catch fire. Unplug high-wattage devices on that circuit and try resetting it once. If it trips immediately, call D Best Electrical Service at 470-414-6473 for professional troubleshooting.'
      }
    ],
    localTestimonial: {
      author: 'Shante Smith',
      location: 'Union City Area',
      rating: 5,
      quote: 'Mr. Samuel was very professional, reasonable and knowledgeable. His price also goes towards the total price. We called him and he was right there. He came and restored our power which was changing the breaker in the breaker box. We are really grateful for Mr. Samuel and will definitely use him again.',
      jobScope: 'Breaker Replacement & Power Restoration'
    }
  },
  {
    slug: 'electrician-east-point-ga',
    name: 'East Point, GA',
    cityName: 'East Point',
    featuredCta: {
      headline: 'Need Electrical Repairs & Diagnostics in East Point, GA?',
      subheadline: 'Arriving via Washington Rd in 15–25 minutes. Methodical troubleshooting for dead outlets, flickering circuits, and ungrounded historic bungalow wiring.',
      buttonText: 'Call East Point Diagnostics: 470-414-6473'
    },
    county: 'Fulton County',
    distanceFromHq: '4.2 miles from College Park HQ',
    typicalResponseTime: '15 - 25 minutes',
    dispatchCorridors: 'Main St, Washington Rd, Camp Creek Pkwy, Cleveland Ave',
    serviceFocus: 'Ungrounded wiring modernization, AFCI/GFCI protection, electrical repairs, and panel replacements.',
    coverageNotes: 'Direct neighbor to College Park. Fast dispatch across Jefferson Park, Downtown East Point, and Washington Rd neighborhoods.',
    primaryService: 'electrical-repairs-troubleshooting-in-college-park-ga',
    description:
      'Just minutes north of our College Park headquarters, East Point homes feature a mix of classic 1920s-1950s bungalows and newer suburban developments. D Best Electrical Service delivers trusted electrical repair and wiring solutions across East Point, including fixing dead outlets, upgrading ungrounded circuits, and installing modern safety protection.',
    metaTitle:
      'Electrician in East Point, GA | D Best Electrical Service',
    metaDescription:
      'Expert residential electrician in East Point, GA. Rewiring, dead outlets, panel upgrades, and safety repairs. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Electrical Repairs & Troubleshooting', slug: 'electrical-repairs-troubleshooting-in-college-park-ga', context: 'Fast diagnosis of dead receptacles, flickering lights, and intermittent circuit faults.' },
      { name: 'Electrical Wiring & Grounding Modernization', slug: 'electrical-wiring-rewiring-in-college-park-ga', context: 'Safely addressing older two-prong cloth or ungrounded wiring in historic East Point homes.' },
      { name: 'Panel Upgrades & Replacements', slug: 'electrical-panel-services-in-college-park-ga', context: 'Replacing hazardous obsolete fuse boxes or crowded panels with 200A breaker panels.' },
      { name: 'Ceiling Fan & Indoor Lighting', slug: 'indoor-lighting-installation-in-college-park-ga', context: 'Adding recessed lighting, dimmers, and ceiling fans to enhance comfort.' }
    ],
    localProjects: [
      {
        title: 'Historic Bungalow Grounding & AFCI Protection',
        neighborhood: 'Jefferson Park / Downtown East Point',
        scope: 'Branch circuit inspection, ground fault protection upgrade, and receptacle replacement.',
        challenge: 'Original 1940s wiring had no grounding conductor, making modern sensitive electronics vulnerable to surges and shocks.',
        solution: 'Installed dual-function AFCI/GFCI circuit breakers at the panel, providing modern fire and shock protection without requiring extensive wall demolition.',
        outcome: 'Homeowner received fully certified NEC-compliant protection, lowering risk and improving safety.',
        image: 'https://images.pexels.com/photos/7518747/pexels-photo-7518747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Wiring and lighting updates in historic East Point home'
      }
    ],
    localFaqs: [
      {
        question: 'Do you work on historic homes in East Point?',
        answer: 'Yes. We have extensive experience working in older East Point bungalows, preserving architectural character while modernizing wiring, panels, and grounding to current safety codes.'
      },
      {
        question: 'How fast can you arrive in East Point for an urgent issue?',
        answer: 'Since East Point borders College Park directly, our technician can typically arrive within 15 to 25 minutes via Washington Rd or Main St.'
      }
    ],
    localTestimonial: {
      author: 'Carl Richardson',
      location: 'East Point Area',
      rating: 5,
      quote: 'The best electrical company out there. He is reasonable, fair, always answers the phone, and completes high quality work. Every job he has completed I have not had an issue with it. I am thankful to have found such an amazing company.',
      jobScope: 'Residential Electrical Work'
    }
  },
  {
    slug: 'electrician-fairburn-ga',
    name: 'Fairburn, GA',
    cityName: 'Fairburn',
    featuredCta: {
      headline: 'Rewiring or Ceiling Fan Mounting in Fairburn, GA?',
      subheadline: 'Serving Durham Lakes and Senoia Rd. Heavy joist fan braces, whole-home copper rewiring, and panel capacity expansion backed by a 1-year warranty.',
      buttonText: 'Schedule Fairburn Service: 470-414-6473'
    },
    county: 'Fulton County',
    distanceFromHq: '9.8 miles from College Park HQ',
    typicalResponseTime: '25 - 40 minutes',
    dispatchCorridors: 'I-85 South, Senoia Rd (Hwy 74), Bohannon Rd, Campbellton Fairburn Rd',
    serviceFocus: 'Whole-home rewiring, ceiling fan installation, panel capacity expansion, and exterior security lighting.',
    coverageNotes: 'Covering historic Fairburn and expanding communities near Durham Lakes. Scheduled visits and daytime hazard response.',
    primaryService: 'electrical-wiring-rewiring-in-college-park-ga',
    description:
      'Homeowners in Fairburn, GA rely on D Best Electrical Service for dependable residential electrical installations and wiring. Whether adding circuits for home additions along Senoia Road or upgrading panels in established neighborhoods, Master Electrician Samuel Ware ensures careful, durable workmanship with a 1-year warranty.',
    metaTitle:
      'Electrician in Fairburn, GA | D Best Electrical Service',
    metaDescription:
      'Licensed residential electrician in Fairburn, GA. Rewiring, ceiling fans, panel upgrades, and lighting. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Electrical Wiring & Rewiring', slug: 'electrical-wiring-rewiring-in-college-park-ga', context: 'Adding dedicated circuits for renovations and replacing compromised conductors.' },
      { name: 'Ceiling Fan Installation & Bracing', slug: 'ceiling-fan-installation-in-college-park-ga', context: 'Safe installation with heavy-duty metal fan-rated mounting brackets.' },
      { name: 'Electrical Panel Services', slug: 'electrical-panel-services-in-college-park-ga', context: 'Increasing panel capacity to safely support modern climate systems and appliances.' },
      { name: 'Outdoor & Security Lighting', slug: 'outdoor-lighting-installation-in-college-park-ga', context: 'Motion floodlights, porch fixtures, and pathway illumination.' }
    ],
    localProjects: [
      {
        title: 'Ceiling Fan Installation on Fan-Rated Brace',
        neighborhood: 'Durham Lakes / Senoia Rd',
        scope: 'Removed unstable light fixture and installed dual ceiling fans with independent wall speed controls.',
        challenge: 'Original ceiling box was only rated for 6-lb light fixtures and would not safely support the weight and vibration of a 52-inch fan.',
        solution: 'Installed expandable steel fan-brace between ceiling joists and wired dual wall controls for fan speed and light dimming.',
        outcome: 'Vibration-free, quiet air circulation and full safety peace of mind.',
        image: 'https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Ceiling fan installation in residential home'
      }
    ],
    localFaqs: [
      {
        question: 'Do you service neighborhoods around Durham Lakes in Fairburn?',
        answer: 'Yes, we regularly service homeowners throughout Fairburn including Durham Lakes, Senoia Road, and downtown Fairburn.'
      },
      {
        question: 'Can you wire separate wall switches for my fan and light?',
        answer: 'Yes. If your current switch only turns the entire unit on and off, we can pull a 14/3 wire or install smart switch controls so you can operate the fan speed and lighting independently.'
      }
    ],
    localTestimonial: {
      author: 'Pamela Harvey',
      location: 'Fairburn Area',
      rating: 5,
      quote: 'I called Mr Ware to place a ceiling fan for me. He did great job. He came on time and the price was fair. I WILL BE CALLING HIM AGAIN FOR ANOTHER JOB TO BE DONE.',
      jobScope: 'Ceiling Fan Installation'
    }
  },
  {
    slug: 'electrician-hapeville-ga',
    name: 'Hapeville, GA',
    cityName: 'Hapeville',
    featuredCta: {
      headline: 'Recessed Lighting or Breaker Repairs in Hapeville, GA?',
      subheadline: 'Serving Virginia Ave and historic Hapeville. Dimmable canless LED wafer layouts, vibration-resistant fixture mounting, and rapid breaker diagnostics.',
      buttonText: 'Call Hapeville Electrician: 470-414-6473'
    },
    county: 'Fulton County',
    distanceFromHq: '5.1 miles from College Park HQ',
    typicalResponseTime: '15 - 25 minutes',
    dispatchCorridors: 'Virginia Ave, Central Ave, I-75, I-85',
    serviceFocus: 'Indoor recessed lighting, circuit breaker troubleshooting, outlet replacements, and safety inspections.',
    coverageNotes: 'Close proximity to College Park base. Fast arrival times along Virginia Avenue and downtown Hapeville.',
    primaryService: 'indoor-lighting-installation-in-college-park-ga',
    description:
      'Hapeville is known for its historic charm and vibrant community near the Atlanta airport corridor. D Best Electrical Service provides expert indoor lighting installation, ceiling fans, breaker troubleshooting, and safety inspections for Hapeville homeowners with honest communication and upfront pricing.',
    metaTitle:
      'Electrician in Hapeville, GA | D Best Electrical Service',
    metaDescription:
      'Professional residential electrician serving Hapeville, GA. Lighting, circuit breakers, outlets, and repairs. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Indoor Lighting & Recessed LEDs', slug: 'indoor-lighting-installation-in-college-park-ga', context: 'Modernizing living rooms, kitchens, and hallways with ultra-thin wafer LED recessed lighting.' },
      { name: 'Circuit Breaker Services', slug: 'circuit-breaker-services-in-college-park-ga', context: 'Diagnosing tripping breakers and replacing aging panel components.' },
      { name: 'Outlet & Switch Replacement', slug: 'outlet-switch-installation-in-college-park-ga', context: 'Installing rocker dimmers, USB-charging outlets, and tamper-resistant receptacles.' },
      { name: 'Electrical Safety Inspections', slug: 'electrical-safety-inspections-in-college-park-ga', context: 'Comprehensive safety audits for home buyers and older properties.' }
    ],
    localProjects: [
      {
        title: 'Recessed LED Lighting Retrofit in Living Room',
        neighborhood: 'Virginia Avenue Historic Corridor',
        scope: 'Designed and installed 6-fixture dimmable LED recessed lighting layout with Lutron dimmer switch.',
        challenge: 'Room was dark with only one switch-controlled outlet and no overhead ceiling lighting.',
        solution: 'Safely fished cabling through ceiling joists without cutting access holes in finished drywall, installed IC-rated airtight LED wafer fixtures.',
        outcome: 'Bright, energy-efficient illumination with seamless dimming and zero drywall patching required.',
        image: 'https://images.pexels.com/photos/7518747/pexels-photo-7518747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Installed recessed ceiling lighting in living room'
      }
    ],
    localFaqs: [
      {
        question: 'Do you offer energy-efficient LED upgrades in Hapeville?',
        answer: 'Yes. We specialize in converting outdated incandescent fixtures and older fluorescent tubes to high-efficiency, warm-white LED solutions with dimmer controls.'
      },
      {
        question: 'How quickly can you evaluate an electrical problem in Hapeville?',
        answer: 'Because Hapeville is just 5 miles from our Dayna Dr location, we can often schedule same-day or next-morning visits for troubleshooting.'
      }
    ],
    localTestimonial: {
      author: 'Mrs Johnson',
      location: 'Hapeville Area',
      rating: 5,
      quote: 'Just bought a house.. main breaker burnt out, very old breaker. D Best was the second number I called, it was late evening and he came out and got my power back on. 👍',
      jobScope: 'Emergency Breaker Replacement'
    }
  },
  {
    slug: 'electrician-south-atlanta-ga',
    name: 'South Atlanta, GA',
    cityName: 'South Atlanta',
    featuredCta: {
      headline: 'Circuit Breaker Diagnostics or Panel Upgrades in South Atlanta, GA?',
      subheadline: 'Serving residential homeowners south of I-20 (Lakewood, Browns Mill, Cascade). Tracing breaker trips, installing whole-house surge protection, and panel upgrades.',
      buttonText: 'Call South Atlanta Electrician: 470-414-6473'
    },
    county: 'Fulton & DeKalb Counties',
    distanceFromHq: '8.5 miles from College Park HQ',
    typicalResponseTime: '25 - 40 minutes',
    dispatchCorridors: 'I-75 North, I-85 North, Lakewood Ave, Jonesboro Rd',
    serviceFocus: 'Circuit breaker diagnosis, whole-home surge protection, subpanel additions, and panel modernization.',
    coverageNotes: 'Focusing strictly on residential homeowners across the South Atlanta residential corridor.',
    primaryService: 'circuit-breaker-services-in-college-park-ga',
    description:
      'Homeowners throughout the South Atlanta corridor turn to D Best Electrical Service for reliable, residential-first electrical services. From tripping breakers and voltage drops to panel upgrades, Master Electrician Samuel Ware delivers transparent, code-compliant workmanship you can count on.',
    metaTitle:
      'Electrician in South Atlanta, GA | D Best Electrical Service',
    metaDescription:
      'Licensed residential electrician serving South Atlanta, GA. Breakers, panels, rewiring, and safety inspections. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Circuit Breaker Services', slug: 'circuit-breaker-services-in-college-park-ga', context: 'Testing circuit loads, identifying ground faults, and replacing fatigued breakers.' },
      { name: 'Electrical Panel Upgrades', slug: 'electrical-panel-services-in-college-park-ga', context: 'Upgrading older panels to 200A to prevent overload conditions.' },
      { name: 'Whole-Home Surge Protection', slug: 'electrical-installation-in-college-park-ga', context: 'Type 2 surge protective devices installed at the main panel to protect expensive electronics.' },
      { name: 'Safety Inspections', slug: 'electrical-safety-inspections-in-college-park-ga', context: 'Pre-purchase and safety compliance inspections for single-family residences.' }
    ],
    localProjects: [
      {
        title: 'Whole-Home Surge Protector & Panel Tune-Up',
        neighborhood: 'South Atlanta / Lakewood Area',
        scope: 'Main panel inspection, neutral bus bar tightening, and Type 2 SPD installation.',
        challenge: 'Frequent neighborhood power fluctuations were causing smart appliances and GFCI outlets to trip repeatedly.',
        solution: 'Installed a Square D HEPD80 whole-house surge protector directly at the main panel and verified system grounding to driven copper rods.',
        outcome: 'Comprehensive protection against voltage spikes; stable circuit operation restored.',
        image: 'https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Main electrical panel with whole house surge protection'
      }
    ],
    localFaqs: [
      {
        question: 'What parts of South Atlanta do you service?',
        answer: 'We service residential properties south of I-20, focusing on communities along the airport corridor, Lakewood, and connecting South Fulton neighborhoods.'
      },
      {
        question: 'How do I know if my panel needs to be replaced?',
        answer: 'Warning signs include breakers that feel hot to the touch, visible rust or corrosion inside the box, flickering lights when appliances start, or panels manufactured by obsolete brands like Federal Pacific or Zinsco.'
      }
    ],
    localTestimonial: {
      author: 'Me Amour',
      location: 'South Atlanta',
      rating: 5,
      quote: 'They are awesome came in did the job after I had 3 other electricians come and do they came in and NAILED IT!! DEFINITELY RECOMMENDED! Explained everything to me and handled the job Thank you again!',
      jobScope: 'Troubleshooting & Repair'
    }
  },
  {
    slug: 'electrician-riverdale-ga',
    name: 'Riverdale, GA',
    cityName: 'Riverdale',
    featuredCta: {
      headline: 'Ceiling Fan Installation or Electrical Repairs in Riverdale, GA?',
      subheadline: 'Dispatched via GA-85 in 20–35 minutes. Quiet wobble-free ceiling fan joist mounting, AC circuit disconnects, and breaker repairs with upfront pricing.',
      buttonText: 'Call Riverdale Electrician: 470-414-6473'
    },
    county: 'Clayton County',
    distanceFromHq: '7.3 miles from College Park HQ',
    typicalResponseTime: '20 - 35 minutes',
    dispatchCorridors: 'GA-85, GA-138, Upper Riverdale Rd, Valley Hill Rd',
    serviceFocus: 'Ceiling fan installation, dedicated AC circuits, breaker replacements, and outdoor lighting.',
    coverageNotes: 'Servicing homes throughout Riverdale and northern Clayton County. Fast dispatch via GA-85.',
    primaryService: 'ceiling-fan-installation-in-college-park-ga',
    description:
      'D Best Electrical Service serves residential homeowners across Riverdale, Georgia with expert electrical repairs, ceiling fan installations, outlet replacements, and panel maintenance. We prioritize safety on every job and stand behind our work with a 1-year workmanship guarantee.',
    metaTitle:
      'Electrician in Riverdale, GA | D Best Electrical Service',
    metaDescription:
      'Local residential electrician in Riverdale, GA. Ceiling fans, breaker repairs, lighting, and outlet upgrades. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Ceiling Fan Installation & Repair', slug: 'ceiling-fan-installation-in-college-park-ga', context: 'Safe ceiling fan mounting on fan-rated junction boxes for all bedroom and living spaces.' },
      { name: 'Circuit Breaker & Panel Maintenance', slug: 'circuit-breaker-services-in-college-park-ga', context: 'Preventing electrical hazards by replacing faulty breakers and balancing panel loads.' },
      { name: 'Outdoor Lighting & Security Fixtures', slug: 'outdoor-lighting-installation-in-college-park-ga', context: 'Weatherproof exterior floodlights, motion sensors, and GFCI-protected outdoor outlets.' },
      { name: 'Electrical Troubleshooting', slug: 'electrical-repairs-troubleshooting-in-college-park-ga', context: 'Diagnosing flickering lights, buzzing switches, and power loss.' }
    ],
    localProjects: [
      {
        title: 'Ceiling Fan Replacement & Dual Wall Switch Wiring',
        neighborhood: 'Upper Riverdale Road Corridor',
        scope: 'Removed outdated fixture, installed fan-rated box, hung 5-blade ceiling fan, and separated motor and light controls.',
        challenge: 'Old plastic box was loose and creating a ticking ceiling noise that prevented homeowners from using the fan.',
        solution: 'Installed steel heavy-duty ceiling brace and configured independent wall switches for whisper-quiet airflow.',
        outcome: 'Stable, secure ceiling fan operation with independent dimmable light control.',
        image: 'https://images.pexels.com/photos/27928760/pexels-photo-27928760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Installed ceiling fan in Riverdale master bedroom'
      }
    ],
    localFaqs: [
      {
        question: 'Can you install a ceiling fan where only a light existed before?',
        answer: 'Yes. We verify the existing ceiling box. If it is only a standard light box, we replace it with a heavy-duty, fan-rated brace anchored to the joists to ensure it will never wobble or fall.'
      },
      {
        question: 'Do you charge a diagnostic fee in Riverdale?',
        answer: 'Yes, we have a clear, flat-rate diagnostic fee to inspect the issue. If you choose to hire us for the repair, 100% of that diagnostic fee is credited directly toward your total bill.'
      }
    ],
    localTestimonial: {
      author: 'Crystal Freeman',
      location: 'Riverdale Area',
      rating: 5,
      quote: 'The electrician came out and did several jobs for me he was reasonable and efficient. He honors his work.',
      jobScope: 'Residential Repairs & Fixtures'
    }
  },
  {
    slug: 'electrician-peachtree-city-ga',
    name: 'Peachtree City, GA',
    cityName: 'Peachtree City',
    featuredCta: {
      headline: 'Dedicated Golf Cart Circuits or Outdoor Lighting in Peachtree City, GA?',
      subheadline: 'Serving Braelinn and Crosstown Dr. Dedicated 240V garage charging circuits, low-voltage landscape lighting, and panel additions with clean workmanship.',
      buttonText: 'Schedule Peachtree City Visit: 470-414-6473'
    },
    county: 'Fayette County',
    distanceFromHq: '18 miles from College Park HQ',
    typicalResponseTime: '35 - 50 minutes',
    dispatchCorridors: 'GA-74 South, I-85 South, Peachtree Pkwy, Crosstown Dr',
    serviceFocus: 'Outdoor & landscape lighting, dedicated circuits, panel upgrades, and whole-home safety inspections.',
    coverageNotes: 'Scheduled appointments throughout Peachtree City. Clear upfront estimates and guaranteed workmanship.',
    primaryService: 'outdoor-lighting-installation-in-college-park-ga',
    description:
      'For homeowners in Peachtree City, GA, D Best Electrical Service provides outdoor landscape lighting, exterior security illumination, panel upgrades, and general residential electrical repairs. We install premium, weather-rated hardware that withstands the elements and keeps your home secure.',
    metaTitle:
      'Electrician in Peachtree City, GA | D Best Electrical Service',
    metaDescription:
      'Residential electrician serving Peachtree City, GA. Outdoor lighting, panel upgrades, ceiling fans, and wiring. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Outdoor & Landscape Lighting Installation', slug: 'outdoor-lighting-installation-in-college-park-ga', context: 'Low-voltage landscape lighting, security floodlights, and GFCI-protected exterior receptacles.' },
      { name: 'Electrical Panel Upgrades & Subpanels', slug: 'electrical-panel-services-in-college-park-ga', context: 'Adding 200A main panels or dedicated subpanels for home workshops and additions.' },
      { name: 'Dedicated Appliance Circuits', slug: 'electrical-installation-in-college-park-ga', context: 'Dedicated 20A to 50A circuits installed with proper conduit and GFCI protection.' },
      { name: 'Ceiling Fan & Indoor Lighting', slug: 'indoor-lighting-installation-in-college-park-ga', context: 'High-ceiling fan installations and architectural indoor lighting.' }
    ],
    localProjects: [
      {
        title: 'Exterior Security Lighting & Pathway Illumination',
        neighborhood: 'Braelinn / Peachtree Pkwy Area',
        scope: 'Installed dual motion-activated LED security floodlights and low-voltage pathway lights.',
        challenge: 'Dark perimeter and walkway created safety concerns at night.',
        solution: 'Installed weather-rated exterior boxes, connected to dedicated GFCI protection, and positioned dual-head LED motion fixtures.',
        outcome: 'Reliable, automated night-time security with minimal energy consumption.',
        image: 'https://images.pexels.com/photos/4933643/pexels-photo-4933643.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: 'Installed exterior security lighting on residential home'
      }
    ],
    localFaqs: [
      {
        question: 'Do you travel to Peachtree City for residential jobs?',
        answer: 'Yes, we regularly schedule residential service calls in Peachtree City for panel upgrades, outdoor lighting, and rewiring.'
      },
      {
        question: 'Are all your exterior electrical installations weatherproof?',
        answer: 'Yes. We strictly use in-use weatherproof covers, NEMA 3R/4 enclosures, and wet-location GFCI protection to ensure full safety during heavy Georgia rainstorms.'
      }
    ],
    localTestimonial: {
      author: 'Jamie LeBlanc',
      location: 'South Metro Atlanta',
      rating: 5,
      quote: "Mr. Samuel Ware saved the day! Something unprepared for went wrong when siding was being installed on our house. We needed an electrician! Thank goodness Mr. Ware came quickly, fixed the issue and handled having the power company restore power. We'd call him back any day for electrical work done right.",
      jobScope: 'Emergency Repair & Power Restoration'
    }
  },
  {
    slug: 'electrician-lanett-al',
    name: 'Lanett, AL',
    cityName: 'Lanett',
    featuredCta: {
      headline: 'Planning a Major Rewiring or Panel Upgrade in Lanett, AL?',
      subheadline: 'Dedicated scheduled service trips along the I-85 South corridor. Complete fuse-to-breaker panel replacements and older home rewiring by Master Electrician Samuel Ware.',
      buttonText: 'Book Lanett Service Consultation: 470-414-6473'
    },
    county: 'Chambers County',
    distanceFromHq: '72 miles via I-85 South',
    typicalResponseTime: 'Scheduled Appointments',
    dispatchCorridors: 'I-85 South Corridor',
    serviceFocus: 'Comprehensive residential rewiring, main panel upgrades, and safety troubleshooting for older family homes.',
    coverageNotes: 'Dedicated route along the I-85 South corridor. Scheduled major electrical projects and code-compliance inspections.',
    primaryService: 'electrical-repairs-troubleshooting-in-college-park-ga',
    description:
      'D Best Electrical Service extends its premier residential electrical services along the I-85 corridor into Lanett, Alabama. Homeowners in Lanett trust Master Electrician Samuel Ware for comprehensive wiring overhauls, service panel upgrades, and durable electrical repairs completed with master-level attention to detail.',
    metaTitle:
      'Electrician in Lanett, AL | D Best Electrical Service',
    metaDescription:
      'Experienced residential electrician serving Lanett, AL. Rewiring, panel upgrades, troubleshooting, and lighting. Call Samuel Ware at 470-414-6473.',
    availableServicesList: [
      { name: 'Electrical Wiring & Whole-Home Rewiring', slug: 'electrical-wiring-rewiring-in-college-park-ga', context: 'Replacing hazardous aged wiring and modernizing older residential properties.' },
      { name: 'Electrical Panel Upgrades (200A)', slug: 'electrical-panel-services-in-college-park-ga', context: 'Upgrading outdated fuse boxes and split-bus panels to reliable modern breaker systems.' },
      { name: 'Electrical Safety Inspections', slug: 'electrical-safety-inspections-in-college-park-ga', context: 'Comprehensive diagnostic safety reviews of panels, grounding, and branch circuits.' },
      { name: 'Outlet & Switch Replacement', slug: 'outlet-switch-installation-in-college-park-ga', context: 'Modernizing switches and adding GFCI protection in kitchens and bathrooms.' }
    ],
    localProjects: [
      {
        title: 'Full Residential Panel Upgrade & Service Overhaul',
        neighborhood: 'Lanett Residential Area',
        scope: 'Removed obsolete 100A fuse box, installed 200A main breaker panel, and driven ground rods.',
        challenge: 'Aged fuse system was overloaded by modern air conditioning and kitchen appliances, blowing fuses regularly.',
        solution: 'Replaced service with a 200A Square D panel, installed whole-home surge protection, and balanced branch circuits.',
        outcome: 'Safe, reliable power distribution with room for future appliance expansion.',
        image: 'https://images.pexels.com/photos/28950842/pexels-photo-28950842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        imageAlt: '200-amp service panel installation in Lanett home'
      }
    ],
    localFaqs: [
      {
        question: 'How do you handle scheduling for Lanett, AL projects?',
        answer: 'We schedule dedicated full-day and multi-day visits for Lanett homeowners to complete major rewiring, panel replacements, or comprehensive repairs efficiently in a single trip.'
      },
      {
        question: 'Do you offer written estimates before starting work in Lanett?',
        answer: 'Yes. We discuss the scope of work in advance and provide clear, upfront written pricing before any work begins.'
      }
    ],
    localTestimonial: {
      author: 'Shareef Raouf',
      location: 'I-85 Service Area',
      rating: 5,
      quote: 'Knew what he was doing. Prompt and professional. I highly recommend him.',
      jobScope: 'Panel & Electrical Service'
    }
  }
];

export const generalFaqs = [
  {
    question: 'Are you licensed and insured?',
    answer:
      'Yes, absolutely. D Best Electrical Service operates under Georgia state-compliant residential electrical guidelines and carries comprehensive commercial general liability insurance ($1,000,000+ coverage) to fully protect your home and property. All work is performed or supervised by experienced master-level professionals in strict accordance with the National Electrical Code (NEC). Where required by Fulton County or local city ordinances, we pull necessary municipal permits and coordinate official inspections.',
  },
  {
    question: 'What warranty and workmanship guarantee do you provide?',
    answer:
      'We stand behind every repair and installation with a 1-Year Workmanship Warranty. If any issue arises from our labor or installation within 12 months, Mr. Samuel Ware will return and make it right at zero additional charge. In addition, all equipment we install (Square D, Eaton, Siemens panels and breakers) includes manufacturer warranty protection.',
  },
  {
    question: 'How do your estimates and diagnostic pricing work?',
    answer:
      'We believe in 100% upfront pricing with zero surprises. When we come out to troubleshoot an electrical fault, we charge a clear, flat-rate diagnostic assessment fee. Crucially, if you choose to proceed with the repair with us, 100% of that diagnostic fee is credited directly toward your total job cost. You will always receive an exact, written estimate before any work begins.',
  },
  {
    question: 'Can you help with an urgent electrical emergency?',
    answer:
      'If you have an urgent safety hazard — such as a burning odor from an outlet, a buzzing or sparking breaker panel, or unexplained sudden power loss to critical circuits — turn off power at the main breaker if you can safely do so and call us immediately at 470-414-6473. Based in College Park, we prioritize daytime emergency dispatches for localized residential hazards. (Note: Widespread neighborhood blackouts should be reported to Georgia Power).',
  },
  {
    question: 'What areas does D Best Electrical Service cover?',
    answer:
      'Our physical headquarters is at 1102 Dayna Dr, College Park, GA 30349. We actively serve College Park, East Point, Union City, Fairburn, Hapeville, South Atlanta, Riverdale, Peachtree City, and the I-85 South corridor into Lanett, AL. We do not charge travel surcharges within our core South Metro communities.',
  },
  {
    question: 'Who will actually perform the electrical work in my home?',
    answer:
      'Your work is personally handled or directly supervised on-site by Master Electrician Samuel Ware, founder of D Best Electrical Service with over 15 years of residential expertise. When you call, you speak directly with the electrician who understands your system — not a call center or an aggressive commissioned salesperson.',
  },
  {
    question: 'What types of electrical projects do you handle?',
    answer:
      'We specialize in residential electrical systems: 200-amp panel upgrades, circuit breaker replacements, ungrounded wiring updates, GFCI/AFCI safety receptacles, indoor recessed lighting, heavy-duty ceiling fan installation, whole-home surge protection, and diagnostic safety inspections.',
  },
  {
    question: 'What should I do before the electrician arrives?',
    answer:
      'Please make sure the area around your electrical panel, breaker box, and the problematic outlets or switches is clear of furniture, boxes, and clutter. If you noticed specific patterns (e.g., lights flickering only when the AC turns on), letting Mr. Ware know will help speed up the diagnostic process.',
  },
  {
    question: 'Do you pull municipal permits for electrical panel and rewiring work?',
    answer:
      'Yes. For heavy electrical modifications — including 200-amp main service panel upgrades, whole-house rewiring, and subpanels — we pull municipal electrical permits with the City of College Park, Fulton County, or Clayton County building departments. Once our work is completed, we schedule and coordinate the official municipal inspection to guarantee your home is 100% compliant with local codes.',
  },
  {
    question: 'How do you coordinate with Georgia Power during main panel upgrades?',
    answer:
      'When upgrading your main service panel or meter base, power from the utility line must be temporarily cut. We handle all direct scheduling and coordination with Georgia Power to disconnect the meter in the morning and reconnect service the same afternoon once our new panel and grounding electrode conductors pass rough inspection.',
  },
];

export const whyChooseUs = [
  {
    icon: 'MessageSquare',
    title: 'Clear Communication',
    description:
      'We explain what we found, what needs to be done, and why — in plain language, without pressure or jargon. You will understand the work before we start.',
  },
  {
    icon: 'Hammer',
    title: 'Careful Workmanship',
    description:
      'Every connection is made up securely, every device is properly supported, and every circuit is tested before we pack up. We take pride in clean, durable work.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Safety-Conscious Service',
    description:
      'We follow safe work practices on every job, from verifying power is off before touching a wire to checking grounding and protection devices on every circuit.',
  },
  {
    icon: 'MapPin',
    title: 'Local to College Park',
    description:
      'We are based in College Park, Georgia, and serve the surrounding communities. When you call, you are talking to a local electrical service provider.',
  },
];

export const serviceProcess = [
  {
    icon: 'Phone',
    title: 'Contact Us',
    description:
      'Call 470-414-6473 and tell us what you need. We will ask about the issue, the space, and your goals for the project.',
    step: '01',
  },
  {
    icon: 'ClipboardList',
    title: 'Discuss the Issue',
    description:
      'We visit your home to assess the situation, identify the cause or scope, and explain the work in plain language with clear options.',
    step: '02',
  },
  {
    icon: 'Wrench',
    title: 'Arrange the Work',
    description:
      'We schedule the job at a time that works for you, complete the work with care, and test everything before we leave.',
    step: '03',
  },
];
