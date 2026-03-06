export interface ExamQuestion {
    id: string;
    question: string;
    marks: number;
    unit: string;
    answer: string[];
    tip?: string;
}

export interface FlashCard {
    id: string;
    front: string;
    back: string;
    category: string;
}

export interface RevisionTopic {
    title: string;
    points: string[];
    color: string;
}

export const revisionTopics: RevisionTopic[] = [
    {
        title: "IoT Architecture",
        color: "#3b82f6",
        points: [
            "Sensor → Microcontroller → Gateway → Cloud → Application",
            "MQTT, HTTP, CoAP — main IoT protocols",
            "IoT = physical devices connected to internet for data sharing",
            "Key components: sensors, actuators, gateways, cloud platforms",
        ],
    },
    {
        title: "AWS IoT Core",
        color: "#f59e0b",
        points: [
            "Device Shadow = virtual copy of device state",
            "Rules Engine = auto-route data to AWS services",
            "AWS Greengrass = edge computing for local AWS Lambda",
            "Uses MQTT, X.509 certs for security",
        ],
    },
    {
        title: "Azure IoT Hub",
        color: "#0ea5e9",
        points: [
            "Device Twins = digital clone with metadata",
            "Azure Digital Twins = 3D virtual environment models",
            "Azure IoT Edge = cloud workloads on edge devices",
            "Integrates with Power BI, Azure ML, Stream Analytics",
        ],
    },
    {
        title: "Google Cloud IoT",
        color: "#10b981",
        points: [
            "Pub/Sub messaging for data routing",
            "Best for AI/ML — Vertex AI, TensorFlow integration",
            "BigQuery for large-scale analytics",
            "Cloud Dataflow for real-time stream processing",
        ],
    },
    {
        title: "Middleware (ROS)",
        color: "#8b5cf6",
        points: [
            "Middleware connects different systems so they communicate",
            "ROS: Nodes + Topics + Messages = robot nervous system",
            "Node-RED: visual drag-drop IoT flow programming",
            "MQTT broker: publish-subscribe messaging hub",
        ],
    },
    {
        title: "Edge Computing",
        color: "#ef4444",
        points: [
            "Process data at source (device), not distant cloud",
            "Key advantage: ultra-low latency (<10ms)",
            "Devices: NVIDIA Jetson, Raspberry Pi",
            "NVIDIA Jetson = edge + AWS Greengrass for AI robotics",
        ],
    },
    {
        title: "IoT Robotic Applications",
        color: "#14b8a6",
        points: [
            "Smart robots: continuous sensing + cloud AI feedback",
            "Mobile robots use SLAM for mapping + navigation",
            "IIoT: factory robots + WMS + predictive maintenance",
            "Healthcare: surgical robots, medicine delivery, patient monitoring",
        ],
    },
    {
        title: "Case Studies",
        color: "#f43f5e",
        points: [
            "Drones: IMU + RTK GPS + IoT telemetry + BVLOS",
            "Amazon Kiva: 750K+ robots, 15-min fulfillment",
            "AgriRobots: NDVI crop analysis, 77% herbicide reduction",
            "All use IoT platform + edge computing + cloud AI",
        ],
    },
];

export const examQuestions: ExamQuestion[] = [
    {
        id: "eq1",
        question: "Explain the overview of IoT platforms and compare AWS IoT, Azure IoT, and Google Cloud IoT.",
        marks: 7,
        unit: "Unit 4",
        answer: [
            "IoT platforms are cloud services that connect, manage, and process data from IoT devices.",
            "They provide device management, data routing, security, and analytics capabilities.",
            "AWS IoT Core: uses MQTT, Device Shadow (virtual device state), Rules Engine for data routing, Greengrass for edge.",
            "Azure IoT Hub: Device Twins, Digital Twins for 3D virtual models, Azure IoT Edge, integrates with Power BI and Azure ML.",
            "Google Cloud IoT: Pub/Sub messaging, integrates with BigQuery and Vertex AI for ML, best for AI-driven applications.",
            "All three support MQTT, X.509 security, and edge computing extensions.",
            "AWS best for general IoT, Azure best for enterprise, Google best for AI/ML robotics.",
        ],
        tip: "Compare all 3 platforms on: protocol, edge extension, key feature, best use case.",
    },
    {
        id: "eq2",
        question: "What is middleware in IoT robotics? Explain ROS and its role in integrating IoT devices.",
        marks: 7,
        unit: "Unit 4",
        answer: [
            "Middleware is software that connects incompatible systems, translating data between them.",
            "In IoT robotics, middleware bridges sensors, IoT platforms, and robot controllers.",
            "ROS (Robot Operating System) is the most widely used robotics middleware framework.",
            "ROS components: Nodes (processes), Topics (data channels), Messages (data packets), Services.",
            "Nodes communicate by publishing/subscribing to topics — like a publish-subscribe system.",
            "ROS Master manages discovery of all nodes in the distributed system.",
            "ROS-bridge connects ROS robots to IoT cloud platforms via WebSocket/MQTT.",
            "Other middleware: Node-RED (visual flow), Apache Kafka (high-throughput streaming).",
        ],
        tip: "Remember: Middleware = Translator. ROS = Robot's nervous system. Node = nerve cell. Topic = nerve pathway.",
    },
    {
        id: "eq3",
        question: "Explain edge computing and its relevance in IoT robotics applications.",
        marks: 7,
        unit: "Unit 4",
        answer: [
            "Edge computing processes data at/near the source device rather than distant cloud servers.",
            "Key advantage: ultra-low latency (<10ms) critical for real-time robot control.",
            "Reduces bandwidth — only processed results sent to cloud, not raw sensor data.",
            "Enables offline operation — robots function without internet connectivity.",
            "AWS Greengrass, Azure IoT Edge, Google Cloud IoT Edge implement cloud features locally.",
            "Edge devices: NVIDIA Jetson (AI), Raspberry Pi (general), Intel NUC (performance).",
            "Hybrid approach: edge for real-time decisions, cloud for analytics and model training.",
            "Critical use cases: autonomous vehicles, surgical robots, industrial safety systems.",
        ],
        tip: "Edge = Fast + Local + Private. Cloud = Powerful + Remote + Delayed. Best robots use BOTH.",
    },
    {
        id: "eq4",
        question: "Explain IoT-enabled smart robotic systems with a practical example.",
        marks: 7,
        unit: "Unit 6",
        answer: [
            "Smart robotic systems combine IoT sensors, cloud AI, and actuators for autonomous operation.",
            "Continuous feedback loop: sense → transmit data → cloud processes → command → robot acts.",
            "Multi-sensor fusion: cameras + LiDAR + IMU + ultrasonic combined for rich environmental awareness.",
            "OTA (Over-the-Air) updates: robot firmware/software improved remotely via IoT.",
            "Machine learning improves robot behavior over time using accumulated IoT data.",
            "Digital twins allow simulation of robot behavior before physical deployment.",
            "Predictive maintenance: IoT monitors robot health, prevents unplanned failure.",
            "Example: Tesla Optimus learns new tasks by streaming sensor data to cloud, receiving improved AI models.",
        ],
        tip: "Smart = Sense + Connect + Process + Act. IoT is the 'connect' part that makes it smart.",
    },
    {
        id: "eq5",
        question: "Describe IIoT robotics applications in industrial settings with examples.",
        marks: 7,
        unit: "Unit 6",
        answer: [
            "IIoT (Industrial Internet of Things) applies IoT to manufacturing and production environments.",
            "Factory robots connected to WMS/ERP systems via IIoT for production coordination.",
            "Real-time monitoring of production rates, quality, energy consumption via IoT dashboards.",
            "Predictive maintenance: vibration/temperature sensors detect faults before breakdown, saving 40% downtime.",
            "Robot arm precision guided by IoT force/torque sensors and machine vision systems.",
            "Digital factory: entire production line modeled as digital twin for optimization.",
            "Protocols used: OPC-UA, Modbus, PROFINET for machine-to-machine IIoT communication.",
            "Example: Volkswagen factory uses 1,400+ IIoT robots reporting status to central SAP system.",
        ],
        tip: "IIoT = Factory robots all talking to one brain. Benefits: less downtime, more efficiency, better quality.",
    },
    {
        id: "eq6",
        question: "Explain drone and warehouse robot case studies as IoT-enabled robotic applications.",
        marks: 7,
        unit: "Unit 6",
        answer: [
            "Drones (UAVs) use IMU for stability, RTK GPS for precision, IoT telemetry for real-time monitoring.",
            "Drone IoT data: battery, altitude, GPS coordinates, camera feed sent to cloud.",
            "Geofencing via IoT prevents drones from entering restricted airspace automatically.",
            "Swarm drones coordinate via IoT platform with no collisions.",
            "Warehouse robots use IoT-RFID for inventory tracking, SLAM for navigation.",
            "Amazon Kiva: 750,000+ robots reduce fulfillment from hours to 15 minutes.",
            "WMS (Warehouse Management System) coordinates all robots via IoT.",
            "Both use edge computing for safety + cloud IoT for fleet coordination.",
        ],
        tip: "Drone = Flying IoT robot. Warehouse Robot = Ground IoT robot. Both need: sensors + cloud + edge.",
    },
    {
        id: "eq7",
        question: "Describe the design and implementation of an IoT-controlled mini robot project.",
        marks: 7,
        unit: "Unit 6 (Mini Project)",
        answer: [
            "Project: WiFi-controlled robot car using ESP32 + AWS IoT + MQTT.",
            "Hardware: ESP32 microcontroller, L298N motor driver, DC motors, chassis, Li-Po battery.",
            "ESP32 connects to AWS IoT Core using X.509 certificate authentication.",
            "Web application publishes MQTT commands (forward/backward/left/right) to AWS IoT topic.",
            "AWS IoT Rules Engine routes MQTT messages to subscribed ESP32 device.",
            "ESP32 receives command, sends signals to L298N motor driver, motors move.",
            "Extensions: add ultrasonic sensor for obstacle avoidance, camera for FPV.",
            "This demonstrates: IoT device + cloud platform + MQTT + edge control all in one project.",
        ],
        tip: "Web App → MQTT → AWS IoT → ESP32 → Motor Driver → Motors. 6 steps = complete IoT robot!",
    },
    {
        id: "eq8",
        question: "Explain smart agriculture robots with IoT. How does precision agriculture work?",
        marks: 7,
        unit: "Unit 6",
        answer: [
            "Smart agriculture uses IoT sensors (soil moisture, pH, temperature) + robots for data-driven farming.",
            "Precision agriculture: each plant/area gets exactly the resource it needs, not uniform treatment.",
            "Agricultural drones capture multispectral images for NDVI crop health analysis.",
            "IoT soil sensors trigger automated irrigation only when moisture level is low.",
            "Autonomous tractors use GPS + IoT for row-by-row precision planting.",
            "Cloud AI forecasts crop yield, disease outbreaks, and optimal harvest timing.",
            "John Deere See & Spray: detects weeds vs crops, sprays only weeds — saves 77% herbicide.",
            "Benefits: 30% water savings, 20% yield increase, reduced environmental impact.",
        ],
        tip: "AgriRobot = Smart farmer with IoT eyes. Knows what EACH plant needs. No waste!",
    },
];

export const flashCards: FlashCard[] = [
    { id: "fc1", front: "What is IoT?", back: "Internet of Things — physical devices connected via internet to share data and be controlled remotely.", category: "Basics" },
    { id: "fc2", front: "What is MQTT?", back: "Lightweight publish-subscribe messaging protocol designed for IoT — ideal for low bandwidth, unreliable networks.", category: "Basics" },
    { id: "fc3", front: "AWS Device Shadow", back: "A virtual JSON copy of a device's state stored in the cloud — apps can interact with it even when device is offline.", category: "AWS IoT" },
    { id: "fc4", front: "AWS Greengrass", back: "AWS service that runs Lambda functions locally on edge devices — enables cloud features without internet.", category: "AWS IoT" },
    { id: "fc5", front: "Azure Digital Twins", back: "Creates virtual 3D models of physical environments for simulation, monitoring and analysis.", category: "Azure IoT" },
    { id: "fc6", front: "Azure IoT Edge", back: "Runs cloud AI/ML workloads directly on IoT edge devices — enables offline intelligence.", category: "Azure IoT" },
    { id: "fc7", front: "Google Pub/Sub", back: "Google's messaging service that routes IoT data from devices to processing services asynchronously.", category: "Google IoT" },
    { id: "fc8", front: "What is Middleware?", back: "Software that connects different systems, translating data between them so incompatible components can communicate.", category: "Middleware" },
    { id: "fc9", front: "ROS (Robot OS)", back: "Open-source robotics middleware: Nodes communicate via Topics with Messages — like a robot's nervous system.", category: "Middleware" },
    { id: "fc10", front: "Edge Computing", back: "Processing data at/near the source device (not cloud) — enables real-time decisions with ultra-low latency.", category: "Edge" },
    { id: "fc11", front: "NVIDIA Jetson", back: "Edge AI computer for robotics — runs deep learning models locally with GPU acceleration.", category: "Edge" },
    { id: "fc12", front: "SLAM", back: "Simultaneous Localization and Mapping — robot builds environmental map while tracking its own position.", category: "Mobile Robots" },
    { id: "fc13", front: "IIoT", back: "Industrial Internet of Things — IoT applied to factories and manufacturing for automation and predictive maintenance.", category: "Industrial" },
    { id: "fc14", front: "Digital Twin", back: "A virtual replica of a physical device/environment used for simulation, testing and monitoring.", category: "Advanced" },
    { id: "fc15", front: "RTK GPS", back: "Real-Time Kinematic GPS — uses ground reference to achieve centimeter-level positioning accuracy for drones/robots.", category: "Drones" },
    { id: "fc16", front: "NDVI", back: "Normalized Difference Vegetation Index — uses drone multispectral imagery to assess crop health.", category: "Agriculture" },
    { id: "fc17", front: "OPC-UA", back: "Industrial IoT communication standard for machine-to-machine data exchange in factory automation.", category: "Industrial" },
    { id: "fc18", front: "L298N", back: "H-bridge motor driver IC that converts microcontroller signals into actual motor voltage and direction control.", category: "Mini Project" },
    { id: "fc19", front: "ESP32", back: "Low-cost microcontroller with built-in WiFi and Bluetooth — ideal for IoT robotics projects.", category: "Mini Project" },
    { id: "fc20", front: "Node-RED", back: "Visual programming tool for IoT — wire devices, APIs and services together with drag-and-drop flow diagrams.", category: "Middleware" },
];
