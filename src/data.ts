import { CapabilityItem, PartnerBrand, IndustryItem, SlaTier } from './types';

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'compute',
    title: 'Devices & Compute',
    category: 'compute',
    shortDesc: 'High-availability server, storage, and virtualization platforms for mission-critical enterprise workloads.',
    description: 'We design and deploy robust, fail-safe compute environments. From rack-mount and blade servers to enterprise-grade SAN/NAS arrays, we ensure your databases, ERP systems, and cloud environments run with maximum compute density and zero hardware bottlenecks.',
    iconName: 'Server',
    subCapabilities: [
      'Enterprise Rack & Blade Servers',
      'High-Performance Storage Arrays (SAN/NAS/All-Flash)',
      'Hyperconverged Infrastructure (HCI)',
      'Enterprise Virtualization (VMware, Proxmox VE, Hyper-V)',
      'High-Performance CAD/AI Workstations',
      'Data Replication & Disaster Recovery Nodes'
    ],
    techSpecs: [
      { label: 'Compute Platforms', value: 'Intel® Xeon® Scalable & AMD EPYC™ Series' },
      { label: 'Memory Architecture', value: 'Multi-channel ECC DDR5 with up to 12TB capacity' },
      { label: 'Enterprise Storage', value: 'U.3 NVMe PCIe Gen5 Hot-Swap Solid State Drives' },
      { label: 'Redundancy Matrix', value: 'N+1 hot-swap power, fans, and controller failover' }
    ],
    architectureDetails: {
      input: 'Enterprise Application Request & Web Server API Traffic',
      processing: 'Hyper-threaded virtualized compute nodes with automated load balancing',
      output: 'High-performance SAN backup replication at 100 Gbps network trunk',
      backup: 'Veeam-powered secure air-gapped Immutable Cloud Storage copies'
    }
  },
  {
    id: 'network',
    title: 'Network & Security',
    category: 'network',
    shortDesc: 'Next-generation high-bandwidth routing, zero-trust security, and modern SD-WAN structures.',
    description: 'Your network is the nervous system of your business. We engineer bulletproof LAN/WAN topologies featuring multi-gigabit core switches, high-speed Wi-Fi 6/7, and Zero-Trust firewall frameworks to defend against external cyber threats while delivering low-latency connections.',
    iconName: 'Shield',
    subCapabilities: [
      'Zero-Trust Next-Generation Firewalls (NGFW)',
      'Software-Defined WAN (SD-WAN) Multi-site Mesh',
      'Multi-Gigabit Core, Distribution, and Edge Switching',
      'Enterprise Campus Wi-Fi 6E/7 & Wireless Controllers',
      'Secure SASE & VPN for Remote Corporate Access',
      'Network Access Control (NAC) & Deep Packet Inspection'
    ],
    techSpecs: [
      { label: 'Network Standards', value: '10G/40G/100G Fiber Optic Backbone' },
      { label: 'Security Protocols', value: 'Zero-Trust Network Access (ZTNA), SASE, IPsec' },
      { label: 'Threat Mitigation', value: 'Real-time AI IPS/IDS, Sandbox, SSL/TLS Inspection' },
      { label: 'System Integration', value: 'Active Directory / LDAP, Radius & SAML SSO' }
    ],
    architectureDetails: {
      input: 'Multi-site WAN links & remote worker VPN requests',
      processing: 'Hardware-accelerated deep packet inspection on Next-Gen Firewalls',
      output: 'Secure, load-balanced routing with QoS prioritization for VoIP & ERP',
      backup: 'Dual-ISP redundant failover with automated 4G/5G cellular backup'
    }
  },
  {
    id: 'surveillance',
    title: 'Surveillance & AI Analytics',
    category: 'surveillance',
    shortDesc: 'Comprehensive security with AI surveillance, ANPR, thermal tracking, and biometric access controls.',
    description: 'Protecting your physical infrastructure is as critical as safeguarding digital assets. We integrate ultra-HD smart IP surveillance, automated number plate recognition (ANPR), and multi-factor biometric systems connected to central monitoring dashboards.',
    iconName: 'Eye',
    subCapabilities: [
      '4K Ultra-HD Smart IP Surveillance Cameras',
      'AI Video Analytics (Facial, Intrusion, Object Tracking)',
      'Automatic Number Plate Recognition (ANPR)',
      'Biometric & Multi-Factor Access Control Systems',
      'Smart Visitor & Attendance Management API Portals',
      'Command Center Video Walls & Network Video Recorders'
    ],
    techSpecs: [
      { label: 'Camera Technology', value: 'Starlight low-light sensor, WDR, H.265+ Compression' },
      { label: 'AI Detection Speed', value: 'Under 150ms person/vehicle classification' },
      { label: 'Access Control', value: 'Facial scanning (99.8% precision), Fingerprint, RFID' },
      { label: 'Storage Scale', value: 'RAID 5/6 hot-spare network storage array with RAID failover' }
    ],
    architectureDetails: {
      input: 'Dual 4K IP Camera Streams over PoE+ Industrial Switches',
      processing: 'Edge AI classification + Central Deep Learning Server processing',
      output: 'High-contrast Command Center Video Wall & SMS/Email alert triggers',
      backup: 'Offsite NAS backup with 90-day retention under cold storage archiving'
    }
  },
  {
    id: 'power',
    title: 'Power & Infrastructure',
    category: 'power',
    shortDesc: 'Double-conversion online UPS systems, precision cooling, and intelligent rack physical security.',
    description: 'Avoid costly micro-interruptions and outages. We engineer enterprise-grade server room infrastructure, complete with high-efficiency double-conversion Online UPS, backup battery systems, and precision air cooling (CRAC) that maintains perfect server environments.',
    iconName: 'Zap',
    subCapabilities: [
      'Double-Conversion Online Modular UPS Systems',
      'Lithium-Ion / VRLA Energy Storage Cabinets',
      'Precision Server In-Row Cooling & CRAC Systems',
      'Intelligent Power Distribution Units (iPDUs)',
      'Server Room Environmental Monitoring Sensors',
      'Structured Fiber & Copper Category 6A Cabling'
    ],
    techSpecs: [
      { label: 'UPS Topology', value: 'True online double-conversion with unity power factor (1.0)' },
      { label: 'Power Conversion Efficiency', value: 'Up to 96% in double conversion, 99% in ECO mode' },
      { label: 'Thermal Precision', value: 'Precision cooling within ±0.5°C and ±3% relative humidity' },
      { label: 'Monitoring Systems', value: 'SNMP v3, Modbus TCP, dry contacts, IoT cloud integration' }
    ],
    architectureDetails: {
      input: 'Unstable Raw Grid Utility Power / Fluctuating Voltage',
      processing: 'Continuous AC to DC to AC conversion, generating pure sine wave output',
      output: 'Balanced 230V/400V power fed directly to intelligent Server Rack PDUs',
      backup: 'Lithium battery bank auto-drain + Auxiliary Diesel Generator startup sync'
    }
  }
];

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    name: 'Cisco Systems',
    category: 'Enterprise Networking & Security',
    description: 'Worldwide leader in IT networking, core switching, Wi-Fi 6E, and security architectures.',
    strength: 'Enterprise Backbones & SD-WAN',
    logoColor: 'text-sky-400'
  },
  {
    name: 'HPE / Aruba',
    category: 'Servers, Storage & Campus Wi-Fi',
    description: 'State-of-the-art ProLiant compute servers, Alletra storage, and smart edge campus networking.',
    strength: 'Compute Density & Wireless Mesh',
    logoColor: 'text-emerald-400'
  },
  {
    name: 'Fortinet',
    category: 'Next-Generation Security',
    description: 'High-performance cyber-security solutions including FortiGate firewalls, FortiAP, and secure SD-WAN.',
    strength: 'AI IPS/IDS & Secure SD-WAN',
    logoColor: 'text-red-400'
  },
  {
    name: 'Dell Technologies',
    category: 'Compute & Storage',
    description: 'Industry-standard PowerEdge server clusters, PowerStore SAN platforms, and virtualization endpoints.',
    strength: 'Ultra-fast SAN Storage & Virtual Nodes',
    logoColor: 'text-blue-500'
  },
  {
    name: 'Lenovo Enterprise',
    category: 'Datacenter Servers',
    description: 'Highly reliable ThinkSystem servers and ThinkAgile software-defined datacenter solutions.',
    strength: 'Energy-Efficient Blades',
    logoColor: 'text-red-500'
  },
  {
    name: 'APC by Schneider',
    category: 'Power & Infrastructure',
    description: 'Industry-defining Smart-UPS systems, modular datacenters, precision cooling, and server enclosures.',
    strength: 'Online Double-Conversion UPS',
    logoColor: 'text-green-500'
  },
  {
    name: 'Honeywell',
    category: 'Surveillance & Building Management',
    description: 'Advanced fire security, access panels, thermal imaging, and smart campus physical defense layers.',
    strength: 'Integrated Security Command Panels',
    logoColor: 'text-amber-500'
  },
  {
    name: 'Sophos',
    category: 'Endpoint & Firewall Security',
    description: 'Synchronized cybersecurity ecosystems linking client endpoints with firewall hardware in real time.',
    strength: 'Intercept X Advanced Security',
    logoColor: 'text-teal-400'
  },
  {
    name: 'Hikvision',
    category: 'AI IP Surveillance',
    description: 'High-definition IP cameras, network video recorders, license plate scanners, and smart AI monitoring.',
    strength: 'DeepinMind Smart Video Analytics',
    logoColor: 'text-orange-500'
  },
  {
    name: 'Juniper Networks',
    category: 'Core Switching & AI Networking',
    description: 'AI-driven network solutions utilizing Mist AI, high-capacity QFX switches, and MX routers.',
    strength: 'Carrier-Grade Core Routers',
    logoColor: 'text-indigo-400'
  },
  {
    name: 'Veeam Software',
    category: 'Enterprise Data Protection',
    description: 'The industry gold standard for ransomware-proof, immutable, multi-platform backup and replication.',
    strength: 'Zero-RTO VM Disaster Recovery',
    logoColor: 'text-emerald-500'
  },
  {
    name: 'Vertiv',
    category: 'Thermal & Critical Power',
    description: 'Liebert precision climate systems, industrial UPS, and high-efficiency datacenter containment rails.',
    strength: 'Row Precision CRAC Cooling Systems',
    logoColor: 'text-red-600'
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    name: 'Government & Defence',
    iconName: 'Building2',
    description: 'Secure, high-compliance networks designed for national defense and administrative departments.',
    useCase: 'Air-gapped secure core switching, defense-grade zero-trust firewalls, and smart secure gates.'
  },
  {
    name: 'Healthcare & Pharma',
    iconName: 'HeartPulse',
    description: 'Zero-downtime medical server setups, high-definition PACS storage arrays, and precision cooling.',
    useCase: '24/7 continuous UPS feed for surgical rooms and low-latency storage for real-time MRI scan databases.'
  },
  {
    name: 'Banking & BFSI',
    iconName: 'Landmark',
    description: 'Highly compliant data solutions featuring continuous replication, physical server enclosures, and NGFW.',
    useCase: 'PCI-DSS certified server clusters, hardware encryption modules, and automated threat neutralization.'
  },
  {
    name: 'Education & Campuses',
    iconName: 'GraduationCap',
    description: 'High-density smart Wi-Fi systems, cloud attendance registers, and comprehensive campus security.',
    useCase: 'Unified outdoor campus-wide Wi-Fi mesh supporting 10,000+ concurrent student devices with NAC.'
  },
  {
    name: 'Smart Manufacturing',
    iconName: 'Factory',
    description: 'Ruggedized industrial network switches, safety thermal cameras, and smart facility access panels.',
    useCase: 'Vibration-resistant network panels for assembly lines and automated perimeter fence intrusion radar.'
  },
  {
    name: 'Logistics & Warehouses',
    iconName: 'Truck',
    description: 'Long-range RFID reader networks, high-definition camera arrays, and smart remote backup grids.',
    useCase: 'High-speed Automatic License Plate Recognition (ANPR) linked to loading dock automatic boom barriers.'
  }
];

export const SLA_TIERS: SlaTier[] = [
  {
    id: 'platinum',
    name: 'Mission Critical (Platinum)',
    responseTime: '4-Hour Guaranteed On-Site Response',
    guaranteedUptime: '99.99% Hardware Availability SLA',
    description: 'Designed for enterprise datacenters, core database banks, and 24/7 manufacturing plants where any hour of downtime results in immense financial loss.',
    pricingEstimate: 'Enterprise Custom AMC Plan',
    features: [
      '24/7/365 Dedicated SLA Engineer dispatch',
      'Hot-swap standby server hardware kept on site',
      'Hourly backup monitoring & automated recovery testing',
      'Monthly structural audits & thermal camera checks',
      'Unlimited emergency callouts with zero extra charge',
      'Direct priority hotline line bypass to L3 Core Architects'
    ]
  },
  {
    id: 'gold',
    name: 'Enterprise Business (Gold)',
    responseTime: '8-Hour On-Site / Next Business Day Response',
    guaranteedUptime: '99.9% Network Availability SLA',
    description: 'Ideal for medium-to-large corporate office spaces, medical clinics, and school campuses that require rapid response but do not operate on a 24-hour cycle.',
    pricingEstimate: 'Standard Business AMC Tier',
    features: [
      '8 AM to 8 PM on-site support dispatch',
      'Standby network routers & firewalls ready in regional warehouse',
      'Daily backup integrity verification reports',
      'Bi-monthly physical cleaning & firmware updates',
      'Up to 12 emergency callouts per calendar year',
      'Dedicated technical account coordinator assigned'
    ]
  },
  {
    id: 'silver',
    name: 'Standard Systems (Silver)',
    responseTime: '24-Hour Diagnostic Response',
    guaranteedUptime: '99.0% Infrastructure SLA',
    description: 'Perfect for small companies, secondary branch offices, or backup warehouses needing professional quarterly maintenance and access to verified emergency technicians.',
    pricingEstimate: 'Essential Support Plan',
    features: [
      '9 AM to 5 PM business hours phone & email support desk',
      'Advanced hardware diagnostic via secure WAN dashboard',
      'Weekly automated security update checks',
      'Quarterly physical rack cleaning & dust remediation',
      'Up to 4 emergency callouts per calendar year',
      'Standard hourly technician rate for additional operations'
    ]
  }
];
