export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface FlowStep {
  label: string;
  icon: string;
  color: string;
}

export interface Topic {
  id: string;
  title: string;
  concept: string;
  analogy: string;
  realWorldExample: string;
  examAnswer: string[];
  memoryTrick: string;
  flowSteps?: FlowStep[];
  keyTerms?: { term: string; definition: string }[];
}

export interface Level {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  badge: string;
  topics: Topic[];
  quiz: QuizQuestion[];
}

export const levels: Level[] = [
  {
    id: 1,
    slug: "iot-basics",
    title: "IoT Basics for Robotics",
    subtitle: "Understand how IoT connects to the physical world",
    icon: "🌐",
    color: "blue",
    gradientFrom: "#3b82f6",
    gradientTo: "#1d4ed8",
    badge: "IoT Pioneer",
    topics: [
      {
        id: "what-is-iot",
        title: "What is IoT?",
        concept:
          "IoT (Internet of Things) is a network of physical devices — sensors, machines, robots — that collect and share data over the internet. Think of it like giving 'eyes, ears, and a voice' to everyday objects so they can talk to each other and to cloud servers.",
        analogy:
          "Imagine your room is a robot. The temperature sensor is its skin feeling heat. The camera is its eyes. The WiFi is its mouth, sending that info to your phone. IoT makes this possible for factories, hospitals, and farms.",
        realWorldExample:
          "A warehouse robot uses IoT sensors to detect obstacles, sends location data to AWS IoT, which processes it and sends back movement commands — all in milliseconds.",
        examAnswer: [
          "IoT stands for Internet of Things — a network of interconnected physical devices.",
          "Devices collect real-world data via sensors (temperature, motion, pressure, etc.).",
          "Data is transmitted over the internet using protocols like MQTT, HTTP, CoAP.",
          "IoT connects physical objects to cloud platforms for processing and control.",
          "In robotics, IoT enables remote monitoring, control, and autonomous decision-making.",
          "IoT architecture: Sensors → Microcontroller → Gateway → Cloud → Application.",
          "Key benefits: real-time data, automation, remote access, predictive maintenance.",
          "IoT protocols: MQTT (lightweight), HTTP (web), CoAP (constrained devices), WebSocket.",
        ],
        memoryTrick:
          "IoT = Internet of THINGS. Things = physical objects. They talk over the internet. Simple!",
        flowSteps: [
          { label: "Physical World (Sensor)", icon: "🌡️", color: "#3b82f6" },
          { label: "Microcontroller (Arduino/RPi)", icon: "🖥️", color: "#8b5cf6" },
          { label: "Gateway (WiFi/4G/5G)", icon: "📡", color: "#06b6d4" },
          { label: "Cloud / IoT Platform", icon: "☁️", color: "#10b981" },
          { label: "Data Processing & AI", icon: "🤖", color: "#f59e0b" },
          { label: "Command Sent Back", icon: "⚡", color: "#ef4444" },
          { label: "Robot Action", icon: "🦾", color: "#8b5cf6" },
        ],
        keyTerms: [
          { term: "Sensor", definition: "A device that detects physical changes (heat, light, motion) and converts them to electrical signals." },
          { term: "Actuator", definition: "A device that performs physical actions (move a motor, open a valve) based on commands." },
          { term: "MQTT", definition: "A lightweight messaging protocol ideal for IoT – like a postal system for small data packets." },
          { term: "Gateway", definition: "A bridge device that connects local IoT sensors to the internet." },
        ],
      },
      {
        id: "iot-robotics-connection",
        title: "How IoT Connects with Robotics",
        concept:
          "IoT gives robots real-time awareness of their environment. Without IoT, a robot is 'blind' — it can only follow pre-programmed steps. With IoT, a robot can sense, think, and react to the real world continuously.",
        analogy:
          "A robot without IoT is like a sleepwalker — moving but unaware. A robot WITH IoT is like a fully awake person using a smartphone — sensing surroundings, getting directions, and making decisions.",
        realWorldExample:
          "Amazon's Kiva warehouse robots use IoT to receive real-time shelf locations, avoid each other, and update order status — all managed from a central cloud system.",
        examAnswer: [
          "IoT enables robots to collect real-time environmental data via sensors.",
          "Robots can communicate with cloud platforms for processing complex decisions.",
          "IoT allows remote monitoring and control of robots from anywhere in the world.",
          "Multiple robots can coordinate via shared IoT platform (swarm robotics).",
          "IoT enables predictive maintenance — detecting faults before breakdown.",
          "Robots become 'smarter' as IoT gives access to AI/ML services in the cloud.",
          "IoT reduces robot downtime through continuous health monitoring.",
          "Real-time feedback loops: sensor data → cloud → command → robot action.",
        ],
        memoryTrick: "IoT + Robot = Awareness. IoT gives the robot SENSES (data in) and VOICE (commands out).",
      },
    ],
    quiz: [
      {
        id: "q1-1",
        question: "What does IoT stand for?",
        options: ["Internet of Technology", "Internet of Things", "Integrated Online Tools", "Interface of Terminals"],
        correct: 1,
        explanation: "IoT = Internet of Things. Physical 'things' connected via the internet to share data.",
      },
      {
        id: "q1-2",
        question: "Which protocol is most commonly used for lightweight IoT messaging?",
        options: ["HTTP", "FTP", "MQTT", "SMTP"],
        correct: 2,
        explanation: "MQTT is designed for low-bandwidth, high-reliability IoT communication — perfect for sensors.",
      },
      {
        id: "q1-3",
        question: "In IoT robotics, what is the role of an actuator?",
        options: ["Collect data from environment", "Transmit data to cloud", "Perform physical actions based on commands", "Store sensor readings"],
        correct: 2,
        explanation: "Actuators convert commands into physical actions — like a motor arm moving or a valve opening.",
      },
    ],
  },
  {
    id: 2,
    slug: "iot-platforms",
    title: "IoT Platforms",
    subtitle: "AWS IoT, Azure IoT, and Google Cloud IoT explained",
    icon: "☁️",
    color: "purple",
    gradientFrom: "#8b5cf6",
    gradientTo: "#6d28d9",
    badge: "Cloud Navigator",
    topics: [
      {
        id: "aws-iot",
        title: "AWS IoT Core",
        concept:
          "AWS IoT Core is Amazon's cloud platform for connecting and managing IoT devices. It acts as a massive message broker — devices publish data, AWS processes it, and sends commands back. It can handle millions of devices simultaneously.",
        analogy:
          "Think of AWS IoT Core like a giant post office. Every robot/sensor is a house. They send letters (data). AWS sorts them, processes them, and delivers replies (commands) — all automatically, 24/7.",
        realWorldExample:
          "A factory with 10,000 sensors sends temperature data to AWS IoT Core every second. AWS triggers an alarm if temperature crosses a threshold and automatically reduces machine speed via a command.",
        examAnswer: [
          "AWS IoT Core is Amazon's managed cloud service for IoT device connectivity.",
          "It uses MQTT protocol for lightweight, real-time device communication.",
          "Provides device registry — keeps track of all connected devices and their states.",
          "Device Shadow: stores the last known state of a device even when offline.",
          "Rules Engine: automatically routes data to other AWS services (Lambda, S3, DynamoDB).",
          "Supports millions of concurrent device connections with high scalability.",
          "AWS Greengrass extends IoT to the edge — runs AWS Lambda functions on local devices.",
          "Security: uses X.509 certificates and IAM policies for device authentication.",
        ],
        memoryTrick: "AWS IoT = Amazon's Big Post Office for Robot Messages. Device Shadows = device's voicemail when offline.",
        keyTerms: [
          { term: "Device Shadow", definition: "A virtual copy of a device's state stored in the cloud. Robots can sync to it even after reconnecting." },
          { term: "Rules Engine", definition: "Automatically processes incoming IoT data and triggers actions (alerts, database writes, etc.)." },
          { term: "AWS Greengrass", definition: "Runs AWS cloud functions locally on edge devices — works even without internet." },
          { term: "MQTT Broker", definition: "A server that receives messages from devices (publishers) and sends them to subscribers." },
        ],
      },
      {
        id: "azure-iot",
        title: "Azure IoT Hub",
        concept:
          "Microsoft Azure IoT Hub is a cloud platform for two-way communication between IoT devices and applications. It's especially strong in enterprise environments and integrates deeply with Microsoft services like Power BI, Azure ML, and Azure Digital Twins.",
        analogy:
          "Azure IoT Hub is like a smart telephone exchange. Devices call in (send data), the exchange routes the call (processes it), and connects it to the right department (Analytics, AI, Dashboard) for action.",
        realWorldExample:
          "A hospital uses Azure IoT Hub to monitor robotic surgical tools in real time. Azure Digital Twins creates a 3D virtual model of the operating room, and alerts are sent to surgeon dashboards via Power BI.",
        examAnswer: [
          "Azure IoT Hub enables bidirectional device-to-cloud and cloud-to-device communication.",
          "Supports MQTT, AMQP, and HTTPS protocols for flexible device connectivity.",
          "Device Twins (similar to AWS Device Shadow) store device metadata and state.",
          "Azure IoT Edge runs cloud workloads (AI/ML models) directly on edge devices.",
          "Azure Digital Twins creates virtual models of physical environments.",
          "Integrates with Azure Stream Analytics for real-time data processing.",
          "Azure Time Series Insights provides historical IoT data visualization.",
          "Strong enterprise security with Azure Active Directory integration.",
        ],
        memoryTrick: "Azure = Microsoft's Smart Telephone Exchange for IoT. Device Twins = digital clone of your device.",
      },
      {
        id: "google-cloud-iot",
        title: "Google Cloud IoT",
        concept:
          "Google Cloud IoT (now part of Google Cloud) connects IoT devices to Google's powerful AI and analytics services. It excels in machine learning integration — using TensorFlow and Vertex AI to make smart decisions from IoT data.",
        analogy:
          "Google Cloud IoT is like a brilliant scientist attached to your robot. The robot collects data, Google's AI brain analyzes it, recognizes patterns, and tells the robot what to do next — smarter every day.",
        realWorldExample:
          "Smart agriculture robots use Google Cloud IoT to send soil and weather data. Google's ML models predict the best watering schedule and send automated irrigation commands back to the robots.",
        examAnswer: [
          "Google Cloud IoT Core manages device connections and authentication.",
          "Uses MQTT and HTTP bridges to connect devices to the cloud.",
          "Pub/Sub messaging system routes IoT data to processing services.",
          "Integrates with BigQuery for large-scale IoT data analytics.",
          "TensorFlow/Vertex AI enables machine learning directly on IoT data streams.",
          "Cloud Dataflow processes IoT data in real-time pipelines.",
          "Strong in AI/ML-driven robotics applications and pattern recognition.",
          "Google's global network provides low-latency connections worldwide.",
        ],
        memoryTrick: "Google IoT = Smart Scientist Robot. Google is best at AI — so Google IoT = AI-powered robotics.",
        flowSteps: [
          { label: "IoT Device / Robot", icon: "🤖", color: "#3b82f6" },
          { label: "MQTT / HTTP Bridge", icon: "🔗", color: "#8b5cf6" },
          { label: "Google Cloud IoT Core", icon: "☁️", color: "#10b981" },
          { label: "Pub/Sub Messaging", icon: "📨", color: "#f59e0b" },
          { label: "BigQuery / Dataflow", icon: "📊", color: "#06b6d4" },
          { label: "AI/ML (Vertex AI)", icon: "🧠", color: "#ef4444" },
          { label: "Action / Response", icon: "⚡", color: "#8b5cf6" },
        ],
      },
    ],
    quiz: [
      {
        id: "q2-1",
        question: "What is AWS Device Shadow?",
        options: [
          "A backup of AWS servers",
          "A virtual copy of a device's state stored in the cloud",
          "A security feature for device encryption",
          "A local copy of cloud data",
        ],
        correct: 1,
        explanation: "Device Shadow stores the last known/desired state of a device — so apps can interact even when device is offline.",
      },
      {
        id: "q2-2",
        question: "Which Azure IoT feature creates virtual models of physical environments?",
        options: ["Azure IoT Hub", "Azure Digital Twins", "Azure Stream Analytics", "Azure Device Twins"],
        correct: 1,
        explanation: "Azure Digital Twins creates 3D virtual/digital replicas of real-world environments for simulation and monitoring.",
      },
      {
        id: "q2-3",
        question: "Google Cloud IoT is strongest in which area?",
        options: ["Hardware manufacturing", "AI/ML integration with IoT data", "Physical device production", "Network infrastructure"],
        correct: 1,
        explanation: "Google's strength is AI/ML. Google Cloud IoT integrates with TensorFlow and Vertex AI for intelligent robotics.",
      },
    ],
  },
  {
    id: 3,
    slug: "middleware",
    title: "Middleware in IoT Robotics",
    subtitle: "The glue that connects devices, clouds, and robots",
    icon: "🔗",
    color: "teal",
    gradientFrom: "#14b8a6",
    gradientTo: "#0f766e",
    badge: "Middleware Integrator",
    topics: [
      {
        id: "what-is-middleware",
        title: "What is Middleware?",
        concept:
          "Middleware is software that sits between different systems and helps them communicate. It's the translator, traffic controller, and connector all in one. In IoT robotics, middleware bridges the gap between raw sensor data and the robot's brain.",
        analogy:
          "Imagine ordering food online. You (customer) place an order. The app (middleware) talks to the restaurant system, payment gateway, and delivery service — translating requests so all systems understand each other. Middleware does the same for IoT and robots.",
        realWorldExample:
          "ROS (Robot Operating System) is middleware that allows a robot's camera sensor, motor controller, and AI vision module — all written in different languages — to communicate seamlessly.",
        examAnswer: [
          "Middleware is software that connects different systems/components to enable communication.",
          "It handles data translation between incompatible protocols and formats.",
          "In IoT robotics, middleware bridges sensors, IoT platforms, and robot controllers.",
          "Common IoT middleware: ROS, MQTT brokers, Apache Kafka, Node-RED.",
          "Functions: message routing, data transformation, security, device management.",
          "Middleware enables interoperability — devices from different manufacturers work together.",
          "It provides abstraction — developers don't need to know hardware details.",
          "Middleware supports publish-subscribe and request-response messaging patterns.",
        ],
        memoryTrick: "Middleware = Middle + Software. It lives in the MIDDLE between systems and makes them talk. Like a translator at the UN!",
        keyTerms: [
          { term: "ROS", definition: "Robot Operating System — open-source middleware framework for robotics. Not an OS but a set of software tools." },
          { term: "Node-RED", definition: "A visual programming tool for wiring IoT devices, APIs, and services together with drag-and-drop flows." },
          { term: "Apache Kafka", definition: "A high-throughput messaging system for real-time data streams — handles millions of messages/second." },
          { term: "Publish-Subscribe", definition: "A messaging pattern where senders (publishers) send data to topics, and receivers (subscribers) get what they need." },
        ],
        flowSteps: [
          { label: "IoT Sensors (Data Source)", icon: "🌡️", color: "#3b82f6" },
          { label: "Middleware Layer (ROS/MQTT)", icon: "🔗", color: "#14b8a6" },
          { label: "Data Translation", icon: "🔄", color: "#8b5cf6" },
          { label: "IoT Platform (AWS/Azure)", icon: "☁️", color: "#10b981" },
          { label: "Robot Controller", icon: "🤖", color: "#f59e0b" },
          { label: "Physical Action", icon: "🦾", color: "#ef4444" },
        ],
      },
      {
        id: "ros-middleware",
        title: "ROS – Robot Operating System",
        concept:
          "ROS (Robot Operating System) is the most widely used middleware in robotics. Despite its name, it's not an operating system — it's a framework of tools, libraries, and conventions that help build robot software. ROS lets different robot parts communicate using topics, services, and actions.",
        analogy:
          "ROS is like the nervous system of a robot. The camera publishes what it sees to a 'vision' topic. The arm subscribes to that topic and reacts. ROS carries the neural signals between all robot parts.",
        realWorldExample:
          "Boston Dynamics robots use ROS-based systems for sensor fusion — combining camera, LiDAR, and IMU data to navigate complex environments. Each sensor publishes to ROS topics, and the navigation module combines them.",
        examAnswer: [
          "ROS is an open-source middleware framework for robot software development.",
          "Core concepts: Nodes (processes), Topics (data channels), Messages (data packets).",
          "Nodes communicate by publishing/subscribing to topics.",
          "Services provide request-response communication for specific tasks.",
          "ROS Master manages discovery of all nodes in the system.",
          "RViz: visualization tool for debugging robot sensors and states.",
          "ROS2 improves on ROS1 with real-time support and DDS middleware.",
          "Integrates with IoT platforms via ROS-bridge for cloud connectivity.",
        ],
        memoryTrick: "ROS = Robot's Nervous System. Nodes = nerve cells. Topics = nerve pathways. Messages = neural signals.",
      },
    ],
    quiz: [
      {
        id: "q3-1",
        question: "What is the primary role of middleware in IoT robotics?",
        options: [
          "To manufacture robot hardware",
          "To connect and enable communication between different systems",
          "To store sensor data permanently",
          "To replace cloud computing",
        ],
        correct: 1,
        explanation: "Middleware is the connector/translator between incompatible systems — sensors, clouds, and robots.",
      },
      {
        id: "q3-2",
        question: "In ROS, what is a 'Topic'?",
        options: [
          "A configuration file",
          "A named data channel through which nodes communicate",
          "A type of robot sensor",
          "A cloud storage bucket",
        ],
        correct: 1,
        explanation: "Topics are named channels — nodes publish data to topics, and other nodes subscribe to receive it.",
      },
      {
        id: "q3-3",
        question: "Which messaging pattern does MQTT use?",
        options: ["Point-to-point", "Broadcast", "Publish-Subscribe", "Request-Response only"],
        correct: 2,
        explanation: "MQTT uses Publish-Subscribe — devices publish to topics, and clients subscribe to receive messages.",
      },
    ],
  },
  {
    id: 4,
    slug: "edge-computing",
    title: "Edge Computing",
    subtitle: "Processing data where it's generated — at the robot",
    icon: "⚡",
    color: "amber",
    gradientFrom: "#f59e0b",
    gradientTo: "#b45309",
    badge: "Edge Master",
    topics: [
      {
        id: "what-is-edge",
        title: "What is Edge Computing?",
        concept:
          "Edge Computing means processing data near where it's generated (at the 'edge' of the network — on the device itself or nearby), instead of sending everything to a distant cloud server. For robots, this means faster decisions with less internet dependency.",
        analogy:
          "Cloud computing = sending your photo to a studio in New York to get it edited and mailed back. Edge computing = editing the photo right on your phone, instantly. Same result, zero travel time.",
        realWorldExample:
          "An autonomous car processes camera and LiDAR data at the edge (onboard computer) to make split-second braking decisions. Sending this data to the cloud would cause dangerous delays.",
        examAnswer: [
          "Edge computing processes data at or near the source, reducing latency.",
          "Opposite of cloud computing — computation happens locally, not in distant servers.",
          "Critical for real-time robotics where millisecond delays can be dangerous.",
          "Reduces bandwidth usage — only processed results sent to cloud, not raw data.",
          "Enables offline operation — robots function without internet connectivity.",
          "AWS Greengrass, Azure IoT Edge, Google Cloud IoT Edge implement edge computing.",
          "Edge devices: NVIDIA Jetson, Raspberry Pi, Intel NUC for AI inference.",
          "Improves privacy — sensitive data processed locally, never leaves the device.",
        ],
        memoryTrick: "Edge = Process at the EDGE of the network (on the device). Fast, Local, Private. No cloud delay!",
        flowSteps: [
          { label: "Sensor Data Generated", icon: "🌡️", color: "#3b82f6" },
          { label: "Edge Device (Jetson/RPi)", icon: "💻", color: "#f59e0b" },
          { label: "Local AI Processing", icon: "🧠", color: "#8b5cf6" },
          { label: "Instant Decision", icon: "⚡", color: "#ef4444" },
          { label: "Robot Action (< 10ms)", icon: "🤖", color: "#10b981" },
          { label: "Summary → Cloud", icon: "☁️", color: "#06b6d4" },
        ],
        keyTerms: [
          { term: "Latency", definition: "Time delay between an event and the system's response. Edge computing minimizes latency." },
          { term: "NVIDIA Jetson", definition: "A powerful edge AI computer for robotics — runs deep learning models locally." },
          { term: "Fog Computing", definition: "A layer between edge and cloud — intermediate nodes process and filter data." },
          { term: "Inference", definition: "Running an AI model on new data to make predictions or decisions." },
        ],
      },
      {
        id: "edge-vs-cloud",
        title: "Edge vs Cloud in Robotics",
        concept:
          "Edge and Cloud computing are complementary — not competing. Edge handles time-critical, local decisions. Cloud handles complex analysis, storage, and global coordination. Smart robotic systems use both together.",
        analogy:
          "Edge = Reflexes (instant, automatic). Cloud = Brain (deep thinking). A robot needs reflexes for immediate dangers and a brain for complex planning. Use both!",
        realWorldExample:
          "A delivery robot uses edge computing to avoid obstacles in real-time (can't wait for cloud). It uses cloud computing to plan the optimal delivery route across the city (requires map data and AI).",
        examAnswer: [
          "Edge: low latency, local processing, offline capable, privacy-preserving.",
          "Cloud: high compute power, unlimited storage, global access, complex AI/ML.",
          "Hybrid approach: edge for real-time control, cloud for analytics and updates.",
          "Edge computing critical for safety-critical applications (surgical robots, autonomous vehicles).",
          "Cloud computing handles fleet management, model training, and reporting.",
          "5G enables faster edge-cloud communication, reducing the tradeoff.",
          "Cost: edge has upfront hardware costs, cloud has ongoing subscription costs.",
          "Modern robotics uses edge-cloud continuum — dynamic task allocation between both.",
        ],
        memoryTrick: "Edge = Reflexes (fast, local). Cloud = Brain (powerful, remote). Best robots use BOTH!",
      },
    ],
    quiz: [
      {
        id: "q4-1",
        question: "Why is edge computing critical for autonomous vehicles?",
        options: [
          "It's cheaper than cloud computing",
          "It processes data locally for split-second decisions without cloud delay",
          "It provides better camera resolution",
          "It replaces GPS navigation",
        ],
        correct: 1,
        explanation: "Autonomous vehicles need millisecond decisions (braking, steering). Cloud round-trips would be too slow and dangerous.",
      },
      {
        id: "q4-2",
        question: "Which device is commonly used for edge AI in robotics?",
        options: ["Amazon Echo", "NVIDIA Jetson", "Google Home", "Raspberry Pi Zero"],
        correct: 1,
        explanation: "NVIDIA Jetson is designed for edge AI — running deep learning models locally with GPU acceleration.",
      },
      {
        id: "q4-3",
        question: "What is the main advantage of edge computing over cloud computing for robotics?",
        options: ["More storage capacity", "Lower latency and real-time processing", "Better internet connectivity", "Cheaper subscription cost"],
        correct: 1,
        explanation: "Edge computing's key advantage is ultra-low latency — data is processed locally, enabling real-time robot control.",
      },
    ],
  },
  {
    id: 5,
    slug: "robotic-applications",
    title: "IoT Robotic Applications",
    subtitle: "Smart, mobile, industrial, healthcare & delivery robots",
    icon: "🤖",
    color: "green",
    gradientFrom: "#10b981",
    gradientTo: "#047857",
    badge: "Robotics Engineer",
    topics: [
      {
        id: "smart-robotic-systems",
        title: "Smart Robotic Systems using IoT",
        concept:
          "Smart robotic systems use IoT to continuously learn from their environment. They combine sensors, actuators, cloud AI, and feedback loops to make intelligent decisions autonomously — without constant human instruction.",
        analogy:
          "A smart robot is like a student who learns from mistakes. Each task gives it data, IoT sends that data to AI in the cloud, AI improves the robot's next decision. It gets smarter with every action.",
        realWorldExample:
          "Tesla's Optimus robot uses IoT sensors + cloud AI to learn new tasks by watching humans. IoT streams sensor data to Tesla's cloud, AI processes it, and updated skill models are sent back to the robot.",
        examAnswer: [
          "Smart robotic systems combine IoT sensors with cloud AI for autonomous decision-making.",
          "Continuous feedback loops: sense → transmit → process → command → act.",
          "Machine learning models improve robot behavior over time using IoT data.",
          "Multi-sensor fusion: cameras, LiDAR, ultrasonic, IMU combined for rich perception.",
          "OTA (Over-the-Air) updates allow remote software upgrades via IoT.",
          "Predictive maintenance: IoT monitors robot health and predicts failures.",
          "Collaborative robots (cobots) use IoT for safe human-robot interaction.",
          "Digital twin technology creates virtual models for simulation before deployment.",
        ],
        memoryTrick: "Smart Robot = Eyes (sensors) + Brain (cloud AI) + Muscles (actuators) + IoT as the nervous system.",
      },
      {
        id: "mobile-robots-iot",
        title: "IoT-Based Mobile Robots",
        concept:
          "Mobile robots are robots that move — on wheels, legs, or through the air. IoT enables continuous communication so they know where they are, what's around them, and where to go next — all in real time.",
        analogy:
          "A mobile robot with IoT is like a taxi driver with Google Maps + phone. GPS tracks location (sensors), Google Maps plans route (cloud AI), dispatcher sends jobs (IoT commands), driver executes (robot actuators).",
        realWorldExample:
          "Amazon's Scout delivery robot navigates sidewalks using IoT-connected cameras and ultrasonic sensors. AWS IoT receives its location every second, tracks progress, and sends route corrections.",
        examAnswer: [
          "Mobile robots use SLAM (Simultaneous Localization and Mapping) for navigation.",
          "IoT provides real-time position tracking via GPS, Ultra-wideband (UWB), or beacons.",
          "Obstacle avoidance uses ultrasonic, infrared, and LiDAR sensors via IoT feedback.",
          "Fleet management: multiple mobile robots coordinated through a central IoT platform.",
          "Communication: WiFi, 4G/5G, Zigbee depending on range requirements.",
          "Real-time mapping data of warehouse/hospital sent to IoT cloud for multi-robot coordination.",
          "Battery management: IoT monitors charge levels and automatically routes to charging stations.",
          "Human tracking: IR + camera sensors via IoT enable robots to follow or assist humans.",
        ],
        memoryTrick: "Mobile Robot + IoT = GPS + Maps + Communication all in one. It's a self-driving taxi with a cloud brain!",
      },
      {
        id: "industrial-iot-robotics",
        title: "Industrial IoT (IIoT) Robotics",
        concept:
          "IIoT (Industrial Internet of Things) applies IoT specifically to manufacturing, production, and industrial settings. IIoT robots work in factories, handling dangerous or repetitive tasks with precision, while IoT connects them to the factory management system.",
        analogy:
          "A factory is like a symphony orchestra. Each robot is a musician. IIoT is the conductor — coordinating all robots, ensuring synchronization, and immediately fixing any player (robot) that goes out of tune (malfunctions).",
        realWorldExample:
          "Volkswagen's smart factory uses 1,400+ IIoT robots connected to a central SAP system. Each robot reports production status, quality metrics, and energy consumption in real time.",
        examAnswer: [
          "IIoT connects industrial robots to factory management systems for automation.",
          "Real-time monitoring: production rates, quality control, energy consumption tracked via IoT.",
          "Predictive maintenance reduces unplanned downtime by 40-50% using IoT sensor data.",
          "OEE (Overall Equipment Effectiveness) measured and optimized through IIoT data.",
          "Robot arm precision guided by IoT force/torque sensors and computer vision.",
          "Digital factory: entire production line simulated/optimized using digital twins.",
          "SCADA systems integrated with IIoT for supervisory control.",
          "Protocols: OPC-UA, Modbus, PROFINET used alongside MQTT for IIoT.",
        ],
        memoryTrick: "IIoT = IoT for Industry. Factory robots connected like one big smart machine. No robot works alone!",
      },
      {
        id: "healthcare-robots",
        title: "Healthcare & Service Robots with IoT",
        concept:
          "Healthcare robots use IoT to monitor patients, assist in surgeries, deliver medicines, and disinfect rooms. IoT provides the real-time data link between robot actions and medical staff oversight.",
        analogy:
          "A healthcare robot with IoT is like a super-nurse that never gets tired. It monitors 50 patients simultaneously (IoT sensors), reports vitals to doctors (cloud dashboard), and alerts on emergencies instantly.",
        realWorldExample:
          "Moxi robot at Texas Medical Center uses IoT to deliver supplies, collect samples, and disinfect rooms. Nurses track Moxi's location and task status via a tablet connected to Azure IoT Hub.",
        examAnswer: [
          "Surgical robots (da Vinci) use IoT for remote monitoring and precision teleoperation.",
          "Patient monitoring robots track vitals (heart rate, SpO2, temperature) via IoT sensors.",
          "Medicine delivery robots navigate hospital corridors using IoT floor mapping.",
          "UV disinfection robots receive room schedules via IoT cloud commands.",
          "Rehabilitation robots use IoT to track patient progress and adjust therapy.",
          "Real-time alerts: if patient vitals go critical, IoT instantly notifies medical staff.",
          "Elderly care robots use IoT for fall detection, reminders, and emergency calling.",
          "Data privacy: HIPAA-compliant IoT platforms protect patient health data.",
        ],
        memoryTrick: "Healthcare Robot + IoT = Super Nurse. Monitors everything, alerts instantly, never sleeps!",
      },
      {
        id: "delivery-robots",
        title: "Autonomous Delivery Robots",
        concept:
          "Autonomous delivery robots navigate from warehouse to destination without human drivers. IoT is their lifeline — providing real-time navigation, customer communication, obstacle avoidance, and fleet management.",
        analogy:
          "An autonomous delivery robot is like a pizza delivery boy who doesn't need directions — IoT GPS shows the way. No traffic ticket risks — IoT-controlled. No forgetting orders — cloud tracks everything.",
        realWorldExample:
          "Starship Technologies' robots deliver food on university campuses. Students track delivery in real-time via app. The IoT platform monitors all robots, handles battery management, and dispatches nearest robot to each order.",
        examAnswer: [
          "Delivery robots use GPS + IoT for real-time location tracking and route planning.",
          "Customer apps receive live updates via IoT cloud — track robot like Uber.",
          "Obstacle avoidance: 360° cameras + ultrasonic sensors via edge computing.",
          "Locker security: IoT-controlled locks that open only when customer scans QR code.",
          "Weather monitoring via IoT — robots avoid rain/hazardous conditions automatically.",
          "Fleet management: central IoT platform dispatches nearest available robot.",
          "Battery management: IoT monitors charge, schedules autonomous charging.",
          "Speed and safety: limited to 4-6 km/h with IoT collision prevention.",
        ],
        memoryTrick: "Delivery Robot = Self-driving pizza guy. IoT is the GPS, the phone, and the manager all at once!",
      },
    ],
    quiz: [
      {
        id: "q5-1",
        question: "What does SLAM stand for in mobile robotics?",
        options: [
          "Simple Linear Automated Movement",
          "Simultaneous Localization and Mapping",
          "Sensor-Led Autonomous Motion",
          "System-Level Autonomous Mechanics",
        ],
        correct: 1,
        explanation: "SLAM allows robots to build a map of unknown environment while simultaneously tracking their location within it.",
      },
      {
        id: "q5-2",
        question: "What is the key benefit of IIoT in manufacturing?",
        options: [
          "Reduces factory building costs",
          "Predictive maintenance reducing unplanned downtime",
          "Replaces all human workers immediately",
          "Increases robot size",
        ],
        correct: 1,
        explanation: "IIoT enables predictive maintenance — sensors detect problems before breakdown, reducing costly unplanned downtime.",
      },
      {
        id: "q5-3",
        question: "Which protocol is OPC-UA associated with?",
        options: ["Consumer IoT", "Industrial IoT (IIoT)", "Healthcare IoT", "Agricultural IoT"],
        correct: 1,
        explanation: "OPC-UA is an industrial communication protocol standard used in IIoT for factory automation and machine-to-machine communication.",
      },
    ],
  },
  {
    id: 6,
    slug: "case-studies",
    title: "Case Studies",
    subtitle: "Drones, warehouse robots, smart agriculture",
    icon: "📋",
    color: "rose",
    gradientFrom: "#f43f5e",
    gradientTo: "#be123c",
    badge: "Case Study Expert",
    topics: [
      {
        id: "drone-case-study",
        title: "Case Study: Drones (UAVs)",
        concept:
          "Drones (Unmanned Aerial Vehicles) are flying IoT robots. They combine flight control systems with IoT connectivity, cameras, and sensors to perform tasks from delivery to surveillance to agriculture — autonomously or remotely.",
        analogy:
          "A drone with IoT is like a flying smartphone. Camera = its eyes. GPS = its location awareness. WiFi/4G = its voice calling home. Cloud = its brain giving orders.",
        realWorldExample:
          "DJI agricultural drones scan crop fields using multispectral cameras. Data uploads to Google Cloud IoT, AI analyzes crop health, and the drone receives waypoints for targeted pesticide spraying — saving 30% chemical usage.",
        examAnswer: [
          "Drones use IMU (Inertial Measurement Unit) for stability and orientation sensing.",
          "GPS + RTK (Real-Time Kinematic) for centimeter-level precision positioning.",
          "IoT telemetry: battery level, altitude, speed, GPS coordinates sent to cloud in real-time.",
          "Swarm drones coordinate via IoT platform — no collisions, synchronized tasks.",
          "Applications: delivery (Amazon Prime Air), surveillance, mapping, agriculture, disaster relief.",
          "Geofencing via IoT prevents drones from entering restricted airspace automatically.",
          "4G/5G connectivity for beyond-visual-line-of-sight (BVLOS) operations.",
          "Edge computing onboard: object detection runs locally for obstacle avoidance.",
        ],
        memoryTrick: "Drone = Flying Smartphone Robot. IoT is the signal keeping it connected, tracked, and smart.",
      },
      {
        id: "warehouse-robots",
        title: "Case Study: Warehouse Robots",
        concept:
          "Warehouse robots revolutionized logistics by using IoT to automate picking, packing, sorting, and inventory management. Amazon's fulfillment centers are the world's best example — using thousands of robots all connected to a single IoT platform.",
        analogy:
          "A warehouse without robots is like a library where you search for every book manually. With IoT robots, it's like Google for physical objects — search an item, a robot instantly finds, retrieves, and delivers it to you.",
        realWorldExample:
          "Amazon Kiva (now Amazon Robotics) deploys 750,000+ robots. Each robot reports location, carries shelves to human pickers, avoids each other via IoT coordination — reducing order fulfillment from hours to 15 minutes.",
        examAnswer: [
          "Warehouse robots use IoT-connected barcode/RFID scanners for inventory tracking.",
          "WMS (Warehouse Management System) connected via IoT to coordinate robot tasks.",
          "Autonomous Mobile Robots (AMRs) navigate via LiDAR and IoT maps.",
          "Real-time inventory: IoT RFID tags on every item, pallets tracked automatically.",
          "Conveyor systems integrated with IoT sensors for package sorting and routing.",
          "Collaborative picking: robots and humans work together, IoT ensures safety zones.",
          "Energy management: IoT monitors robot battery levels, queues charging automatically.",
          "Analytics: IoT data drives warehouse layout optimization and peak demand planning.",
        ],
        memoryTrick: "Warehouse Robot + IoT = Amazon Magic. Order in 2 clicks → robot delivers shelf to human in 15 minutes.",
      },
      {
        id: "agriculture-robots",
        title: "Case Study: Smart Agriculture Robots",
        concept:
          "Smart agriculture (AgriTech) robots use IoT sensors to monitor soil, weather, and crop health — then autonomously perform tasks like planting, watering, spraying, and harvesting with precision. This is called Precision Agriculture.",
        analogy:
          "Traditional farming = watering the whole garden equally. Smart AgriTech = each plant gets exactly what it needs. IoT tells the robot: 'Plant A needs water, Plant B needs fertilizer' — like a personalized diet plan for each plant.",
        realWorldExample:
          "John Deere's See & Spray robot uses computer vision + IoT to detect weeds vs crops at 12 mph. It sprays herbicide only on weeds — saving 77% herbicide costs. Data goes to John Deere's cloud for farm analytics.",
        examAnswer: [
          "Smart agriculture uses IoT soil sensors (moisture, pH, nutrients) for data-driven farming.",
          "Crop monitoring drones send multispectral images to cloud for NDVI analysis.",
          "Automated irrigation: IoT weather + soil sensors trigger watering only when needed.",
          "Autonomous tractors use GPS + IoT for precision planting row by row.",
          "Livestock monitoring: IoT tags track health, location, and movement of animals.",
          "Predictive analytics: cloud AI forecasts crop yield, disease outbreaks, harvest timing.",
          "Greenhouse automation: IoT controls temperature, humidity, CO2 for optimal growth.",
          "Benefits: 30% water savings, 77% chemical reduction, increased yield by 20%.",
        ],
        memoryTrick: "AgriRobot + IoT = Smart Farmer. Gives each plant exactly what it needs. Save water, save money, grow more!",
      },
    ],
    quiz: [
      {
        id: "q6-1",
        question: "What technology allows drones to achieve centimeter-level precision positioning?",
        options: ["Regular GPS", "RTK (Real-Time Kinematic) GPS", "WiFi triangulation", "Barometric pressure"],
        correct: 1,
        explanation: "RTK GPS corrects standard GPS errors using ground reference stations, achieving centimeter-level accuracy.",
      },
      {
        id: "q6-2",
        question: "How long did order fulfillment take in Amazon warehouses BEFORE robots?",
        options: ["15 minutes", "1 hour", "Several hours", "Next day"],
        correct: 2,
        explanation: "Before Amazon Kiva robots, warehouse order fulfillment took hours. Robots + IoT reduced it to ~15 minutes.",
      },
      {
        id: "q6-3",
        question: "What is NDVI used for in agricultural drones?",
        options: ["Navigation waypoints", "Measuring crop/plant health from aerial imagery", "Drone speed control", "Battery monitoring"],
        correct: 1,
        explanation: "NDVI (Normalized Difference Vegetation Index) uses multispectral imaging to assess crop health from drone cameras.",
      },
    ],
  },
  {
    id: 7,
    slug: "mini-project",
    title: "Mini Project: IoT-Controlled Robot",
    subtitle: "Build a real IoT robot — concept to code",
    icon: "🛠️",
    color: "indigo",
    gradientFrom: "#6366f1",
    gradientTo: "#4338ca",
    badge: "Project Builder",
    topics: [
      {
        id: "project-overview",
        title: "Project: WiFi-Controlled Robot Car",
        concept:
          "Build a robot car controlled over WiFi using ESP32 microcontroller and AWS IoT. You publish movement commands from a web app, AWS IoT routes them to the ESP32, and the robot moves. No wires between phone and robot!",
        analogy:
          "You're the general (web browser), AWS is the radio tower (message relay), WiFi is the airwaves, and the ESP32 robot is your soldier — following commands in real-time.",
        realWorldExample:
          "This is the exact same concept used in remote-operated drones, home automation robots, and remote surgical tools — just at a much simpler scale for learning.",
        examAnswer: [
          "Hardware: ESP32 microcontroller, L298N motor driver, DC motors, chassis, Li-Po battery.",
          "Software stack: Arduino IDE for ESP32, AWS IoT Core for cloud communication.",
          "Communication: ESP32 subscribes to MQTT topic on AWS IoT for commands.",
          "Web UI publishes MQTT messages (forward/backward/left/right/stop) to AWS IoT.",
          "AWS IoT Rules Engine routes commands to the ESP32 via MQTT.",
          "Movement control: L298N driver converts digital commands to motor voltage.",
          "Security: X.509 certificates authenticate ESP32 with AWS IoT Core.",
          "Extensions: add camera for FPV, ultrasonic for obstacle avoidance, GPS for tracking.",
        ],
        memoryTrick: "ESP32 (ears) + AWS IoT (relay) + Web App (remote) = Wireless Robot Car. 3 parts, 1 system!",
        flowSteps: [
          { label: "Web App (Browser)", icon: "💻", color: "#6366f1" },
          { label: "MQTT Publish Command", icon: "📤", color: "#8b5cf6" },
          { label: "AWS IoT Core", icon: "☁️", color: "#10b981" },
          { label: "MQTT Subscribe (ESP32)", icon: "📥", color: "#f59e0b" },
          { label: "L298N Motor Driver", icon: "⚙️", color: "#ef4444" },
          { label: "DC Motors Move", icon: "🚗", color: "#3b82f6" },
        ],
        keyTerms: [
          { term: "ESP32", definition: "A low-cost WiFi+Bluetooth microcontroller — the brain of your IoT robot." },
          { term: "L298N", definition: "Motor driver IC that converts microcontroller signals into motor power." },
          { term: "X.509 Certificate", definition: "A digital certificate used to authenticate IoT devices with cloud services." },
          { term: "MQTT Topic", definition: "A named channel like 'robot/commands' where messages are published and subscribed." },
        ],
      },
    ],
    quiz: [
      {
        id: "q7-1",
        question: "Which microcontroller is ideal for a WiFi-connected IoT robot?",
        options: ["Arduino Uno (no WiFi)", "ESP32 (built-in WiFi+Bluetooth)", "Raspberry Pi (Linux-based)", "ATmega328"],
        correct: 1,
        explanation: "ESP32 has built-in WiFi and Bluetooth, making it perfect for IoT robotics without extra modules.",
      },
      {
        id: "q7-2",
        question: "What is the role of L298N in a robot car?",
        options: [
          "WiFi communication",
          "Converts microcontroller signals to motor power",
          "GPS positioning",
          "Sensor data collection",
        ],
        correct: 1,
        explanation: "L298N is an H-bridge motor driver — it converts the ESP32's digital signals into actual motor voltage and direction.",
      },
      {
        id: "q7-3",
        question: "How does the ESP32 receive commands from AWS IoT?",
        options: ["Bluetooth only", "HTTP polling every second", "MQTT subscription to a topic", "Physical cable connection"],
        correct: 2,
        explanation: "ESP32 subscribes to an MQTT topic on AWS IoT. When a command is published, AWS instantly delivers it to the ESP32.",
      },
    ],
  },
];
