const quizCategories = {
  "linkedin-claudecode": {
    name: "LinkedIn-ClaudeCode (75 Questions)",
    questions: [
      {
        id: "lc_1",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What is the primary purpose of the CI Class Manager in ServiceNow?",
        options: [
          "To create new CMDB tables from scratch",
          "To manage CI classes, table structure, class attributes, and hierarchy",
          "To delete outdated CI records",
          "To import data from external sources"
        ],
        correct: [1],
        explanation: "CI Class Manager is the central location to manage CI classes and configure CMDB health settings, including table structure, class attributes, and hierarchy."
      },
      {
        id: "lc_2",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which component provides a centralized framework for identifying and reconciling data from different data sources in the CMDB?",
        options: [
          "CI Class Manager",
          "CMDB Query Builder",
          "Identification and Reconciliation Engine (IRE)",
          "Data Manager"
        ],
        correct: [2],
        explanation: "IRE (Identification and Reconciliation Engine) provides a centralized framework for identifying and reconciling data from different data sources to maintain CMDB integrity."
      },
      {
        id: "lc_3",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What does CMDB 360 provide?",
        options: [
          "A 360-degree backup of the CMDB",
          "Multisource data aggregation and source precedence for CIs",
          "A circular visualization of all CI relationships",
          "An annual review cycle for CMDB data"
        ],
        correct: [1],
        explanation: "CMDB 360 (Multisource CMDB) provides multisource data aggregation, allowing data from multiple sources to be combined with source precedence rules."
      },
      {
        id: "lc_4",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "In IRE, what is the purpose of identification rules?",
        options: [
          "To authorize which data sources can write to the CMDB",
          "To uniquely identify CIs based on CI attributes to prevent duplicates",
          "To schedule CI health checks",
          "To define CI lifecycle stages"
        ],
        correct: [1],
        explanation: "Identification rules uniquely identify CIs using sets of attributes to determine if a CI already exists or is newly discovered, preventing duplicate CIs."
      },
      {
        id: "lc_5",
        domain: "Govern – Health",
        type: "single",
        question: "What happens when a new table is created in the CMDB regarding IRE rules?",
        options: [
          "No rules are applied until manually created",
          "It derives identification and reconciliation rules from its parent table if they exist",
          "Default rules are automatically generated",
          "The table is excluded from IRE processing"
        ],
        correct: [1],
        explanation: "When a new table is created in the CMDB, it derives identification and reconciliation rules from its parent table if these rules exist."
      },
      {
        id: "lc_6",
        domain: "Govern – Health",
        type: "single",
        question: "What is the purpose of reconciliation rules in IRE?",
        options: [
          "To identify duplicate CIs",
          "To manage authorization and update priority between discovery sources",
          "To create new CI classes",
          "To schedule data imports"
        ],
        correct: [1],
        explanation: "Reconciliation rules manage authorization and update priority between discovery sources, allowing only designated authoritative data sources to write to the CMDB."
      },
      {
        id: "lc_7",
        domain: "Govern – Health",
        type: "single",
        question: "When is reconciliation applied in the IRE process?",
        options: [
          "Only during insert operations",
          "Only during update operations when a matching CI is found",
          "During both insert and update operations",
          "Only during delete operations"
        ],
        correct: [1],
        explanation: "Reconciliation is required only for update operations, when a matching CI is found. When IRE inserts a new CI, reconciliation is not applied."
      },
      {
        id: "lc_8",
        domain: "Govern – Health",
        type: "single",
        question: "What is a reclassification task in IRE?",
        options: [
          "A task to delete obsolete CIs",
          "A task created for CIs that couldn't be automatically reclassified during identification",
          "A task to merge duplicate CIs",
          "A task to update CI attributes"
        ],
        correct: [1],
        explanation: "Reclassification tasks are created for CIs that couldn't be automatically reclassified during identification. Users review these to decide if manual reclassification is appropriate."
      },
      {
        id: "lc_9",
        domain: "Govern – Health",
        type: "single",
        question: "Which IRE API creates or updates a CI based on identification and reconciliation rules?",
        options: [
          "identifyCI()",
          "CMDBTransformUtil",
          "createOrUpdateCI()",
          "reconcileCI()"
        ],
        correct: [2],
        explanation: "createOrUpdateCI() is a scriptable API that creates or updates a CI based on identification and reconciliation rules."
      },
      {
        id: "lc_10",
        domain: "Govern – Health",
        type: "single",
        question: "What is a 'partial item' in IRE enhanced features?",
        options: [
          "A CI with some attributes missing",
          "A payload item that doesn't contain necessary data for unique identification",
          "A half-completed reconciliation rule",
          "A CI that has been partially deleted"
        ],
        correct: [1],
        explanation: "A partial item is a payload item that doesn't contain the necessary data for unique identification."
      },
      {
        id: "lc_11",
        domain: "Ingest – Other Tools",
        type: "multiple",
        question: "Which of the following are valid IRE APIs? (Choose TWO)",
        options: [
          "createOrUpdateCI()",
          "deleteCI()",
          "CMDBTransformUtil",
          "reconcileAllCIs()"
        ],
        correct: [0, 2],
        explanation: "createOrUpdateCI() is used for general CI creation/updates via IRE, and CMDBTransformUtil is used exclusively with Import Sets for IRE processing."
      },
      {
        id: "lc_12",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Which of the following is NOT a common Service Graph Connector?",
        options: [
          "AWS",
          "Azure",
          "SAP",
          "SCCM"
        ],
        correct: [2],
        explanation: "Common Service Graph Connectors include AWS, Azure, GCP, SCCM, Intune, Active Directory, VMware, and 30+ others. SAP is not a standard Service Graph Connector."
      },
      {
        id: "lc_13",
        domain: "Insight – Reporting",
        type: "single",
        question: "What is the primary purpose of Service Graph Connectors?",
        options: [
          "To create custom CI classes",
          "To ingest data from external sources into the CMDB",
          "To generate health reports",
          "To manage user authentication"
        ],
        correct: [1],
        explanation: "Service Graph Connectors ingest data from external sources (AWS, Azure, SCCM, etc.) into the CMDB."
      },
      {
        id: "lc_14",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "What technology is used for ETL operations in ServiceNow?",
        options: [
          "Flow Designer only",
          "IntegrationHub ETL",
          "CI Class Manager",
          "CMDB Query Builder"
        ],
        correct: [1],
        explanation: "IntegrationHub ETL is the technology used for Extract, Transform, Load operations into the CMDB."
      },
      {
        id: "lc_15",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which attributes sync automatically between Asset and CI records?",
        options: [
          "Name and Description",
          "Install Status and Hardware Status",
          "Location and Department",
          "Serial Number and IP Address"
        ],
        correct: [1],
        explanation: "Install Status and Hardware Status sync automatically between Asset and CI records."
      },
      {
        id: "lc_16",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is a key benefit of Discovery over manual CI creation?",
        options: [
          "Lower licensing costs",
          "Automated detection and population of CIs with current data",
          "Simpler configuration",
          "No IRE rules needed"
        ],
        correct: [1],
        explanation: "Discovery automatically detects and populates CIs with current, accurate data, reducing manual effort and risk of errors."
      },
      {
        id: "lc_17",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is 'technical debt' in CMDB data ingestion?",
        options: [
          "The cost of ServiceNow licensing",
          "Accumulated data quality issues from poor ingestion practices",
          "The time spent on CI creation",
          "The number of API calls made"
        ],
        correct: [1],
        explanation: "Technical debt refers to accumulated data quality issues from poor ingestion practices, such as missing relationships or stale data."
      },
      {
        id: "lc_18",
        domain: "Govern – Health",
        type: "single",
        question: "How do Import Sets interact with IRE?",
        options: [
          "Import Sets bypass IRE entirely",
          "IRE can be applied to Import Sets to prevent duplicate CIs",
          "Import Sets replace IRE functionality",
          "IRE only works with Discovery"
        ],
        correct: [1],
        explanation: "IRE can be applied when Import Sets import CIs into the CMDB, preventing duplicate CIs that Import Sets might otherwise cause."
      },
      {
        id: "lc_19",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Which API is used exclusively with Import Sets for IRE processing?",
        options: [
          "createOrUpdateCI()",
          "identifyCI()",
          "CMDBTransformUtil",
          "CreateOrUpdateCIEnhanced()"
        ],
        correct: [2],
        explanation: "CMDBTransformUtil is used exclusively with Import Sets to apply IRE processes to imported data."
      },
      {
        id: "lc_20",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the relationship between Discovery and Service Graph Connectors?",
        options: [
          "They are the same thing",
          "Discovery is for on-premise; Service Graph Connectors are for cloud/third-party",
          "Service Graph Connectors replace Discovery entirely",
          "Discovery manages Service Graph Connectors"
        ],
        correct: [1],
        explanation: "Discovery is primarily for on-premise infrastructure while Service Graph Connectors handle cloud and third-party integrations."
      },
      {
        id: "lc_21",
        domain: "CMDB Architecture",
        type: "single",
        question: "What does source_recency_timestamp in an IRE payload represent?",
        options: [
          "When the CI was first created",
          "The timestamp of the data from the source system",
          "When the IRE rule was last modified",
          "The CMDB backup timestamp"
        ],
        correct: [1],
        explanation: "source_recency_timestamp represents the timestamp of the data from the source system, helping resolve conflicting attribute values."
      },
      {
        id: "lc_22",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "Which data sources can leverage IRE APIs?",
        options: [
          "Only ServiceNow Discovery",
          "Only Import Sets",
          "Any data source including third-party via REST or scriptable APIs",
          "Only Service Graph Connectors"
        ],
        correct: [2],
        explanation: "Any data source including third-party sources can leverage REST or scriptable IRE APIs."
      },
      {
        id: "lc_23",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "What happens to last_discovered when a payload does not include it?",
        options: [
          "It remains unchanged",
          "IRE updates it with the current timestamp",
          "The CI is marked as stale",
          "The CI is deleted"
        ],
        correct: [1],
        explanation: "If last_discovered is not in the payload, IRE updates it with the current timestamp."
      },
      {
        id: "lc_24",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is the Identification Simulator used for?",
        options: [
          "To test network discovery patterns",
          "To construct a validated payload and simulate IRE processing before execution",
          "To simulate CMDB failures",
          "To test Service Graph Connector configs"
        ],
        correct: [1],
        explanation: "Identification Simulator constructs a validated payload and simulates IRE processing to examine results before actual submission."
      },
      {
        id: "lc_25",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Which of the following are valid methods for populating the CMDB? (Choose THREE)",
        options: [
          "Discovery",
          "Service Graph Connectors",
          "Import Sets",
          "Manual SQL insertion"
        ],
        correct: [0, 1, 2],
        explanation: "Discovery, Service Graph Connectors, and Import Sets are all valid methods. Direct SQL insertion is never used in ServiceNow."
      },
      {
        id: "lc_26",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "How many key metrics make up the CMDB Health Score?",
        options: [
          "4",
          "5",
          "6",
          "8"
        ],
        correct: [2],
        explanation: "The CMDB Health Score consists of 6 key metrics: Correctness, Completeness, Compliance, Relationship, Staleness, and Duplicate."
      },
      {
        id: "lc_27",
        domain: "Insight – Reporting",
        type: "single",
        question: "Which is NOT one of the three CMDB Health KPIs?",
        options: [
          "Correctness",
          "Completeness",
          "Compliance",
          "Configuration"
        ],
        correct: [3],
        explanation: "The three CMDB Health KPIs are Correctness, Completeness, and Compliance. Configuration is not a KPI."
      },
      {
        id: "lc_28",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What does the 'Staleness' metric measure?",
        options: [
          "CIs with incorrect data",
          "CIs not updated within the Effective Duration time period",
          "CIs missing required fields",
          "CIs with duplicate relationships"
        ],
        correct: [1],
        explanation: "Staleness measures the percentage of CIs not updated within the Effective Duration time period specified in the staleness rule."
      },
      {
        id: "lc_29",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "What is the default Effective Duration for the base system staleness rule?",
        options: [
          "30 days",
          "60 days",
          "90 days",
          "120 days"
        ],
        correct: [1],
        explanation: "The base system default staleness rule sets the Effective Duration to 60 days."
      },
      {
        id: "lc_30",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What does the 'Completeness' KPI measure?",
        options: [
          "Whether CIs have all relationships",
          "Whether required and recommended fields are populated",
          "Whether CIs pass audit checks",
          "Whether CIs are free of duplicates"
        ],
        correct: [1],
        explanation: "Completeness measures whether CIs have their required (mandatory) and recommended fields populated."
      },
      {
        id: "lc_31",
        domain: "Insight – Reporting",
        type: "single",
        question: "The 'Correctness' KPI includes which sub-metrics?",
        options: [
          "Required and Recommended",
          "Audit and Compliance",
          "Orphan, Staleness, and Duplicate",
          "Relationship and Containment"
        ],
        correct: [2],
        explanation: "Correctness aggregates the Orphan, Staleness, and Duplicate metrics."
      },
      {
        id: "lc_32",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What defines an 'orphan' CI in CMDB Health?",
        options: [
          "A CI with too many relationships",
          "A CI that satisfies orphan rule criteria or has missing data in its table",
          "A CI that was recently created",
          "A CI with duplicate attributes"
        ],
        correct: [1],
        explanation: "A CI is orphan if it satisfies criteria in an orphan rule or if data is missing for the CI in its respective table."
      },
      {
        id: "lc_33",
        domain: "Govern – Health",
        type: "single",
        question: "What is a CMDB remediation rule?",
        options: [
          "A rule that prevents CI creation",
          "A rule associated with a task for a failed health test that applies corrective actions",
          "A rule that defines CI classes",
          "A rule that schedules Discovery scans"
        ],
        correct: [1],
        explanation: "A CMDB remediation rule applies corrective actions to CIs that failed a health test — automatically or manually."
      },
      {
        id: "lc_34",
        domain: "Insight – Reporting",
        type: "single",
        question: "Which CMDB Health Dashboard views are available?",
        options: [
          "Class View, Service View, and Health Group View",
          "Summary View, Detail View, and Export View",
          "Admin View, User View, and Report View",
          "Monthly View, Quarterly View, and Annual View"
        ],
        correct: [0],
        explanation: "The CMDB Health Dashboard provides three views: Class View, Service View, and Health Group View."
      },
      {
        id: "lc_35",
        domain: "Govern – Dashboards",
        type: "single",
        question: "What must be enabled to start gathering CMDB Health data?",
        options: [
          "Discovery patterns",
          "CMDB Health Dashboard jobs (initially disabled)",
          "Service Graph Connectors",
          "CMDB Query Builder"
        ],
        correct: [1],
        explanation: "The CMDB Health Dashboard jobs must be enabled as they are initially disabled."
      },
      {
        id: "lc_36",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the 'Compliance' KPI based on?",
        options: [
          "CI relationship counts",
          "Results of actual CMDB audit runs",
          "Number of data sources",
          "CI creation timestamps"
        ],
        correct: [1],
        explanation: "The Compliance KPI is based on the results of actual CMDB audit runs."
      },
      {
        id: "lc_37",
        domain: "Govern – Health",
        type: "single",
        question: "How does the Duplicate metric count duplicates in a set?",
        options: [
          "All CIs in the set",
          "Total CIs minus one",
          "Only the oldest CI",
          "Only the newest CI"
        ],
        correct: [1],
        explanation: "In a set of duplicate CIs, the count is the total number of CIs minus one."
      },
      {
        id: "lc_38",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is a 'duplicate relationship'?",
        options: [
          "Two CIs with the same name",
          "Relationships with identical parent/child CIs, identical type, and identical port",
          "Two CIs in the same class",
          "Relationships created by different sources"
        ],
        correct: [1],
        explanation: "Duplicate relationships have identical parent/child CIs, identical relationship type, and identical port."
      },
      {
        id: "lc_39",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is an 'orphan relationship'?",
        options: [
          "A relationship with too many child CIs",
          "A relationship missing either a parent CI, a child CI, or both",
          "A relationship that hasn't been used",
          "A relationship between different domains"
        ],
        correct: [1],
        explanation: "An orphan relationship is missing either a parent CI, a child CI, or both."
      },
      {
        id: "lc_40",
        domain: "Govern – Health",
        type: "single",
        question: "What are Principal Classes in CMDB?",
        options: [
          "Classes that store user data",
          "Key CI classes that are central to CMDB operations and governance",
          "Classes created by administrators",
          "Classes that cannot be modified"
        ],
        correct: [1],
        explanation: "Principal Classes are key CI classes central to CMDB operations and governance."
      },
      {
        id: "lc_41",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CI lifecycle attributes track operational and install status?",
        options: [
          "status and phase",
          "operational_status and install_status",
          "lifecycle_stage and lifecycle_phase",
          "current_state and target_state"
        ],
        correct: [1],
        explanation: "The CI lifecycle attributes operational_status and install_status track status."
      },
      {
        id: "lc_42",
        domain: "Insight – Reporting",
        type: "single",
        question: "Where can you access CMDB Health dashboards?",
        options: [
          "Only through the main ServiceNow dashboard",
          "In CMDB Workspace under Home > Quick Links",
          "Only through Reports module",
          "Only through the admin console"
        ],
        correct: [1],
        explanation: "CMDB Health dashboards are accessed in CMDB Workspace: Workspaces > CMDB Workspace > Home > Quick Links."
      },
      {
        id: "lc_43",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What does the Deduplication Wizard help with?",
        options: [
          "Creating new CI classes",
          "Identifying and merging duplicate CI records",
          "Setting up Service Graph Connectors",
          "Configuring CSDM layers"
        ],
        correct: [1],
        explanation: "The Deduplication Wizard helps identify and merge duplicate CI records."
      },
      {
        id: "lc_44",
        domain: "Insight – Reporting",
        type: "single",
        question: "Is CMDB Health domain-separation aware?",
        options: [
          "No, it shows all data regardless of domain",
          "Yes, it shows health based on the logged-on user's domain",
          "Only for Compliance KPI",
          "Only in Class View"
        ],
        correct: [1],
        explanation: "CMDB Health is domain aware — it shows health based on data/rules/settings from the logged-on user's domain."
      },
      {
        id: "lc_45",
        domain: "Govern – Health",
        type: "single",
        question: "What does the 'Required' sub-metric under Completeness measure?",
        options: [
          "Fields that are optional but recommended",
          "Fields defined as mandatory that are not populated",
          "Fields that have been recently updated",
          "Fields that contain duplicate values"
        ],
        correct: [1],
        explanation: "Required measures the percentage of CIs where mandatory fields are not populated."
      },
      {
        id: "lc_46",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "What does the 'Recommended' sub-metric measure?",
        options: [
          "Mandatory fields",
          "Fields set as recommended that are not populated",
          "Best practice compliance",
          "Audit certification status"
        ],
        correct: [1],
        explanation: "Recommended measures CIs where recommended fields are not populated. Out-of-box, no recommended fields are specified."
      },
      {
        id: "lc_47",
        domain: "CSDM – Relationships",
        type: "single",
        question: "How does CMDB Health detect stale relationships?",
        options: [
          "By checking relationship creation dates",
          "A relationship with a stale CI as parent or child is considered stale",
          "By counting relationship modifications",
          "By auditing relationship types"
        ],
        correct: [1],
        explanation: "A relationship where a stale CI is a parent or child is considered stale."
      },
      {
        id: "lc_48",
        domain: "Insight – Reporting",
        type: "single",
        question: "What can the 'Add Identifier Fields In Recommended Rules' scheduled job do?",
        options: [
          "Delete old identification rules",
          "Set criterion attributes from active identification rules as recommended fields",
          "Create new CI classes",
          "Generate health reports"
        ],
        correct: [1],
        explanation: "This job sets criterion attributes from active identification rules as recommended fields for Completeness."
      },
      {
        id: "lc_49",
        domain: "CSDM – Relationships",
        type: "single",
        question: "For the Compliance KPI audit test, what must a CI do to pass?",
        options: [
          "Have all required fields populated",
          "Have no duplicate relationships",
          "Be in compliance with ALL audits for that CI",
          "Have been updated within 60 days"
        ],
        correct: [2],
        explanation: "To pass the audit test, a CI must be in compliance with ALL audits defined for that CI."
      },
      {
        id: "lc_50",
        domain: "CI Classes & Tables",
        type: "single",
        question: "What does CMDB Health NOT support?",
        options: [
          "CMDB tables",
          "Extended CMDB classes",
          "Non-CMDB tables",
          "Relationship health"
        ],
        correct: [2],
        explanation: "CMDB Health doesn't support non-CMDB tables."
      },
      {
        id: "lc_51",
        domain: "Insight – Reporting",
        type: "multiple",
        question: "Which are valid CMDB Health KPIs? (Choose THREE)",
        options: [
          "Correctness",
          "Completeness",
          "Compliance",
          "Configuration"
        ],
        correct: [0, 1, 2],
        explanation: "The three KPIs are Correctness, Completeness, and Compliance. Configuration is a domain, not a KPI."
      },
      {
        id: "lc_52",
        domain: "Insight – Reporting",
        type: "single",
        question: "What does NLQ stand for in ServiceNow CMDB?",
        options: [
          "Network Level Query",
          "Natural Language Query",
          "Nested Logic Query",
          "Node Linking Query"
        ],
        correct: [1],
        explanation: "NLQ stands for Natural Language Query — query the CMDB using natural language."
      },
      {
        id: "lc_53",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the CMDB Query Builder used for?",
        options: [
          "Writing SQL queries",
          "Creating visual queries showing CIs and their relationships",
          "Building REST API endpoints",
          "Creating CI classes"
        ],
        correct: [1],
        explanation: "CMDB Query Builder creates visual queries and reports showing CIs and their relationships."
      },
      {
        id: "lc_54",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the Unified Map?",
        options: [
          "A geographic map of data centers",
          "A visual representation of CI relationships and dependencies",
          "A network topology map",
          "A display of CSDM layers"
        ],
        correct: [1],
        explanation: "Unified Map provides a visual representation of CI relationships and dependencies."
      },
      {
        id: "lc_55",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What are Dependency Views used for?",
        options: [
          "Viewing code dependencies",
          "Visualizing upstream and downstream CI dependencies",
          "Viewing user access dependencies",
          "Viewing license dependencies"
        ],
        correct: [1],
        explanation: "Dependency Views visualize upstream and downstream CI dependencies."
      },
      {
        id: "lc_56",
        domain: "Insight – Reporting",
        type: "single",
        question: "What is the structure of a Data Foundations Dashboard Playbook?",
        options: [
          "Plan, Execute, Review, Close",
          "Summary of indicator, Overview of problem, Importance of addressing issue, Fix or Improve",
          "Identify, Analyze, Resolve, Verify",
          "Discover, Configure, Deploy, Monitor"
        ],
        correct: [1],
        explanation: "Playbooks follow: 1) Summary of indicator 2) Overview of problem 3) Importance of addressing issue 4) Fix or Improve."
      },
      {
        id: "lc_57",
        domain: "Insight – Reporting",
        type: "single",
        question: "What type of reports does CMDB 360 provide?",
        options: [
          "Financial reports only",
          "Aggregated data from multiple sources for a unified CI view",
          "User activity reports",
          "License utilization reports"
        ],
        correct: [1],
        explanation: "CMDB 360 provides aggregated data from multiple sources giving a unified CI view."
      },
      {
        id: "lc_58",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Where is the Relationship Health Dashboard accessed?",
        options: [
          "System Administration > Reports",
          "CMDB Workspace > Home > Quick Links",
          "Service Catalog",
          "Discovery Dashboard"
        ],
        correct: [1],
        explanation: "Relationship Health Dashboard is accessed via CMDB Workspace > Home > Quick Links."
      },
      {
        id: "lc_59",
        domain: "Insight – Reporting",
        type: "single",
        question: "What does the CI Health tile on a CI form show?",
        options: [
          "CI creation history",
          "Widgets showing CI health reports",
          "CI cost information",
          "CI user access logs"
        ],
        correct: [1],
        explanation: "The CI Health tile contains widgets showing CI health reports that can be scrolled through."
      },
      {
        id: "lc_60",
        domain: "Insight – Reporting",
        type: "single",
        question: "How can you view an individual CI's health report?",
        options: [
          "Only through the main Health Dashboard",
          "Open the CI in CMDB Workspace and view the CI Health tile",
          "Only through API calls",
          "Only through scheduled reports"
        ],
        correct: [1],
        explanation: "On a CI form in CMDB Workspace, the CI Health tile shows individual CI health reports."
      },
      {
        id: "lc_61",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What charts does the Relationship Health Dashboard show?",
        options: [
          "Only duplicate relationships",
          "Charts for duplicate, orphan, and stale relationships",
          "Only orphan CIs",
          "Only CI class distribution"
        ],
        correct: [1],
        explanation: "It shows various charts for duplicate, orphan, and stale relationships."
      },
      {
        id: "lc_62",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "What is the CMDB Success Advisor?",
        options: [
          "A consulting service",
          "A tool that provides guidance and recommendations for CMDB optimization",
          "A certification program",
          "A third-party integration"
        ],
        correct: [1],
        explanation: "CMDB Success Advisor provides guidance and recommendations for CMDB optimization."
      },
      {
        id: "lc_63",
        domain: "Insight – Reporting",
        type: "single",
        question: "What can you do from the Health Dashboard Class View?",
        options: [
          "Only view CI counts",
          "View CI/class health reports with aggregations and access remediation tasks",
          "Only export data",
          "Only create new CIs"
        ],
        correct: [1],
        explanation: "Class View shows CI/class health reports with aggregations for metrics, KPIs, and class branches, plus remediation tasks."
      },
      {
        id: "lc_64",
        domain: "Insight – Reporting",
        type: "single",
        question: "What does drilling down on a KPI tile allow you to do?",
        options: [
          "Edit the KPI calculation",
          "View detailed CI lists and select individual CIs",
          "Delete unhealthy CIs",
          "Modify health rules"
        ],
        correct: [1],
        explanation: "Drilling down shows detailed CI lists where you can select individual CIs for health info."
      },
      {
        id: "lc_65",
        domain: "Insight – Reporting",
        type: "single",
        question: "What does Service View on the Health Dashboard show?",
        options: [
          "Only service catalog items",
          "Service health reports with CI health aggregations per service",
          "Service Level Agreements",
          "Service Graph Connector status"
        ],
        correct: [1],
        explanation: "Service View shows service health reports with detailed CI health per service."
      },
      {
        id: "lc_66",
        domain: "Insight – Reporting",
        type: "multiple",
        question: "Which are valid ways to visualize CMDB data in ServiceNow? (Choose TWO)",
        options: [
          "Unified Map",
          "CMDB Query Builder",
          "SQL Developer",
          "Excel Plugin"
        ],
        correct: [0, 1],
        explanation: "Unified Map and CMDB Query Builder are built-in ServiceNow tools for CMDB visualization."
      },
      {
        id: "lc_67",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What does CSDM stand for?",
        options: [
          "Configuration Standard Data Management",
          "Common Service Data Model",
          "Central System Database Model",
          "Comprehensive Service Design Method"
        ],
        correct: [1],
        explanation: "CSDM stands for Common Service Data Model."
      },
      {
        id: "lc_68",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What is the primary goal of following the CSDM framework?",
        options: [
          "Reducing licensing costs",
          "Consistent accuracy in reporting and analytics",
          "Faster CI creation",
          "Simplified user interface"
        ],
        correct: [1],
        explanation: "CSDM ensures consistent accuracy in reporting and analytics."
      },
      {
        id: "lc_69",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "Which CSDM domain contains foundational data supporting all others?",
        options: [
          "Design & Planning",
          "Foundation",
          "Service Delivery",
          "Ideation & Strategy"
        ],
        correct: [1],
        explanation: "The Foundation domain contains data required to enable platform features and supports all other domains."
      },
      {
        id: "lc_70",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "How many CSDM layers are in the data model?",
        options: [
          "3",
          "4",
          "5",
          "7"
        ],
        correct: [2],
        explanation: "CSDM has 5 layers: Foundation Data, Design Data, Sell/Consume Data, Manage Technical Services Data, and Manage Portfolio Data."
      },
      {
        id: "lc_71",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What does 'CSDM-compliant' mean for ServiceNow products?",
        options: [
          "Certified by a third party",
          "They share identical access to the underlying CSDM data model",
          "Meet government regulations",
          "They are open source"
        ],
        correct: [1],
        explanation: "CSDM-compliant means products share identical access to the underlying CSDM data model."
      },
      {
        id: "lc_72",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What are the three main service types in CSDM?",
        options: [
          "Infrastructure, Platform, and Software Services",
          "Business Services, Technical Services, and Application Services",
          "Internal, External, and Shared Services",
          "Core, Extended, and Custom Services"
        ],
        correct: [1],
        explanation: "The three main CSDM service types are Business Services, Technical Services, and Application Services."
      },
      {
        id: "lc_73",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What key principle guided CSDM to 'prescribe data relationships'?",
        options: [
          "Let users define their own",
          "Tell users in a clear direct way which relationships and references to use",
          "Minimize the number of relationships",
          "Use only automated relationship creation"
        ],
        correct: [1],
        explanation: "CSDM prescribes data relationships — telling users clearly which relationships and references to use."
      },
      {
        id: "lc_74",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What does CSDM ensure about data integrations?",
        options: [
          "They are free of charge",
          "They use prescribed technologies to ensure data integrity",
          "They bypass IRE processing",
          "They only support ServiceNow data sources"
        ],
        correct: [1],
        explanation: "CSDM requires consistent data integrations using prescribed technologies for data integrity."
      },
      {
        id: "lc_75",
        domain: "CSDM – Domains & Objects",
        type: "multiple",
        question: "Which are valid CSDM data domains? (Choose THREE)",
        options: [
          "Foundation",
          "Service Consumption",
          "Database Administration",
          "Design & Planning"
        ],
        correct: [0, 1, 3],
        explanation: "Foundation, Service Consumption, and Design & Planning are valid CSDM data domains. Database Administration is not."
      }
    ]
  },
  "cisdf-exam1": {
    name: "CIS-DF Practice Exam 1 (75 Questions)",
    questions: [
      {
        id: "e1_1",
        domain: "CSDM – Domains & Objects",
        type: "multiple",
        question: "A CMDB Administrator is beginning the journey of populating the CMDB and needs to verify that any data which is no longer useful/applicable is removed. Which governance management tool will accomplish this?",
        options: [
          "CI Class Manager",
          "CMDB and CSDM Data Foundations Dashboard",
          "CMDB Health Dashboard",
          "CMDB Data Manager",
          "De-duplication Templates"
        ],
        correct: [3],
        explanation: "CMDB Data Manager provides governance tools including policies to retire, archive, and delete CIs that are no longer useful or applicable."
      },
      {
        id: "e1_2",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "What types of policies can be created within CMDB Data Manager? (Choose 2)",
        options: [
          "De-duplication",
          "Archive",
          "Reconciliation",
          "Retire"
        ],
        correct: [1, 3],
        explanation: "CMDB Data Manager supports Archive and Retire policy types (along with Attestation, Certification, and Delete)."
      },
      {
        id: "e1_3",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "A CMDB Administrator wants to educate the team on the various actions that can be performed within the CMDB Workspace. What actions can be initiated from the CMDB Workspace? (Choose 2)",
        options: [
          "Execute ServiceNow Discovery",
          "Create a CMDB Data Manager certification policy",
          "Remediate duplicate CI records",
          "Create a new CMDB class"
        ],
        correct: [1, 2],
        explanation: "From the CMDB Workspace, you can create CMDB Data Manager certification policies and remediate duplicate CI records."
      },
      {
        id: "e1_4",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator changes the query for the SCCM Service Graph Connector. What is the impact of this change?",
        options: [
          "The Data Source for the SCCM Service Graph Connector will be marked as Inactive",
          "Any Scheduled Jobs for the SCCM Service Graph Connector will need to be configured",
          "Any updates for the SCCM Service Graph Connector will be skipped during the upgrade"
        ],
        correct: [2],
        explanation: "Customizing a Service Graph Connector means any updates to that connector will be skipped during future upgrades to preserve customizations."
      },
      {
        id: "e1_5",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Using existing baseline Data Manager policies, what condition must a CI meet before it can be archived or deleted?",
        options: [
          "Be marked as inactive",
          "Be marked as critical",
          "Be retired and in end of life",
          "Be fully operational and in use"
        ],
        correct: [2],
        explanation: "CIs must be in the 'End of Life - Retired' lifecycle state before they can be archived or deleted using baseline Data Manager policies."
      },
      {
        id: "e1_6",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CSDM Data Manager needs metrics on the alignment of product models, locations, and business units with best practices. Which tab in the CSDM Data Foundations Dashboard provides this information?",
        options: [
          "Run",
          "Foundation",
          "Crawl",
          "Walk",
          "Fly"
        ],
        correct: [1],
        explanation: "The Foundation tab in the CSDM Data Foundations Dashboard provides metrics on alignment of foundational data like product models, locations, and business units."
      },
      {
        id: "e1_7",
        domain: "CSDM – Relationships",
        type: "single",
        question: "User endpoint devices are imported into the CMDB and populate the 'Assigned to' field on the Computer CI. The Asset team wants the 'Assigned to' field populated on the related Asset. What action does a Configuration Analyst take to achieve this in an automated way?",
        options: [
          "Configure a business rule on the computer table to use a script to populate the 'Assigned to' field on the asset",
          "Use the Asset-CI Field Mapping module to create a new rule to replicate the 'Assigned to' value between the asset and associated CI",
          "Hide the 'Assigned to' field on the asset record and create a new field that dot walks to the related CI"
        ],
        correct: [1],
        explanation: "The Asset-CI Field Mapping module is the proper automated way to sync field values between CIs and their related Assets."
      },
      {
        id: "e1_8",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB Administrator is asked to clean up the CMDB duplicates. What is the preferred way to manage this task?",
        options: [
          "My Tasks in the Application Navigator",
          "The de-duplication task module",
          "The de-duplication dashboard on the CMDB workspace"
        ],
        correct: [2],
        explanation: "The de-duplication dashboard on the CMDB workspace is the preferred centralized location for managing duplicate cleanup tasks."
      },
      {
        id: "e1_9",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator wants to ensure all short-lived CIs that have not been discovered in the past week are removed. After retiring the CI records, which recommended action does the CMDB Administrator take?",
        options: [
          "Create a delete policy",
          "Create a scheduled job",
          "Create a business rule"
        ],
        correct: [0],
        explanation: "After retiring CIs, a delete policy should be created in CMDB Data Manager to remove the retired CIs."
      },
      {
        id: "e1_10",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator group aims to establish a process for receiving task notifications when the Support Group or Managed By Group fields are not populated for operational Linux servers. Which ServiceNow modules can be leveraged to configure recommended fields and generate task records?",
        options: [
          "Technical Service Offerings and Dynamic CI groups",
          "CMDB Workspace and Scheduled Jobs",
          "Dynamic CI groups and CMDB groups",
          "CI Class Manager and Health Preferences"
        ],
        correct: [3],
        explanation: "CI Class Manager (to configure recommended fields) and Health Preferences (to generate tasks when fields are missing) work together for this purpose."
      },
      {
        id: "e1_11",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator is asked to create a query using the CMDB Query Builder that displays all operational CIs belonging to a specific application service. Which steps provide the desired outcome?",
        options: [
          "1. Add Business Application, Application Service, and Configuration Item classes. 2. Define filters. 3. Configure relationships. 4. Run query.",
          "1. Add Application Service and Configuration Item classes. 2. Configure relationships. 3. Define filters for app service name and operational status. 4. Run query.",
          "1. Add Application Service and Configuration Item classes. 2. Configure relationships. 3. Add Operational Status and Name as columns. 4. Run query."
        ],
        correct: [1],
        explanation: "The correct approach is to add the relevant classes, configure relationships between them, then define the filters for application service name and operational status before running the query."
      },
      {
        id: "e1_12",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "What is the value of using the CMDB in security operations? (Choose 2)",
        options: [
          "Allows security team to assess and remediate an incident",
          "Enables audits and attestations across CIs",
          "Auto-resolves a vulnerability",
          "Identifies the IT infrastructure with a vulnerability"
        ],
        correct: [0, 3],
        explanation: "The CMDB helps security operations by allowing teams to assess/remediate incidents and identifying IT infrastructure with vulnerabilities."
      },
      {
        id: "e1_13",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB Administrator needs to set a CI Class as a Principal Class. Which CI Class Manager tab would need to be accessed?",
        options: [
          "Health > Attributes",
          "Class Info > Basic Info",
          "Class Info > Attributes"
        ],
        correct: [1],
        explanation: "The Principal Class checkbox is found on the Class Info > Basic Info tab in CI Class Manager."
      },
      {
        id: "e1_14",
        domain: "Govern – Health",
        type: "single",
        question: "An organization utilizes multiple data sources to update its CMDB. A high-priority data source stops updating records. Which configuration can be used to allow a lower-priority data source to update records after a specified period of inactivity from the higher-priority source?",
        options: [
          "Data Refresh Rules",
          "Health Inclusion Rules",
          "Identification Rules",
          "Reconciliation Rules"
        ],
        correct: [0],
        explanation: "Data Refresh Rules allow a lower-priority data source to update records after a specified period of inactivity from a higher-priority source."
      },
      {
        id: "e1_15",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator wants to leverage the Staleness metric from the CMDB Health Dashboard - Correctness Scorecard. What is the default duration of this metric?",
        options: [
          "24 hours",
          "30 days",
          "7 days",
          "60 days"
        ],
        correct: [1],
        explanation: "The default staleness duration in the CMDB Health Dashboard Correctness Scorecard is 30 days."
      },
      {
        id: "e1_16",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Drag and drop the CMDB Health Dashboard metric to the description: Which metric measures CMDB records that represent the same physical or logical asset multiple times?",
        options: [
          "Orphan",
          "Stale",
          "Duplicate",
          "Required"
        ],
        correct: [2],
        explanation: "The Duplicate metric identifies CMDB records that represent the same physical or logical asset multiple times."
      },
      {
        id: "e1_17",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "The Configuration Management team has developed a healthy CMDB with discovered infrastructure data and Service Mapping. How will these improvements enhance the change management process? (Choose 2)",
        options: [
          "Automatically schedules and deploys changes without human review",
          "Provides insight into the potential impact of the change",
          "Ensures no changes result in service downtime",
          "Enables auto population of the assignment group field to dynamically route changes"
        ],
        correct: [1, 3],
        explanation: "A trusted CMDB provides impact analysis for changes and enables auto-population of assignment groups for dynamic routing."
      },
      {
        id: "e1_18",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which management tool is an automated agent-based solution running patterns?",
        options: [
          "ServiceNow Discovery",
          "Import Sets",
          "Agent Client Collector",
          "Service Graph Connector"
        ],
        correct: [2],
        explanation: "Agent Client Collector (ACC) is the automated agent-based solution that runs patterns on endpoints."
      },
      {
        id: "e1_19",
        domain: "Insight – Reporting",
        type: "single",
        question: "A CMDB Administrator has a report listing all CMDB Services without an owner and wants to use a Playbook. What Governance process play can prevent this from recurring?",
        options: [
          "Make the field Managed by mandatory on all CIs",
          "Make the field Owned by mandatory",
          "Set a default value on the Service Owner field so that it is never empty"
        ],
        correct: [1],
        explanation: "Making the Owned by field mandatory ensures every service must have an owner assigned, preventing ownership gaps."
      },
      {
        id: "e1_20",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator is creating technical documentation including attributes, IRE rules, and suggested relationships. Which central location is used to collect this information?",
        options: [
          "CI Class Manager",
          "CMDB Data Manager",
          "CI Identifiers",
          "CMDB Workspace"
        ],
        correct: [0],
        explanation: "CI Class Manager is the central location for viewing attributes, IRE rules, and suggested relationships for CI classes."
      },
      {
        id: "e1_21",
        domain: "CMDB Architecture",
        type: "single",
        question: "Where can a CMDB 360/Multisource CMDB Saved Query be viewed and created in the CMDB Workspace?",
        options: [
          "CMDB Query Builder",
          "Coverage window on the CMDB 360 tab",
          "Saved queries window on the CMDB 360 tab",
          "Saved queries window on the Insights tab"
        ],
        correct: [2],
        explanation: "CMDB 360 saved queries are viewed and created in the Saved queries window on the CMDB 360 tab."
      },
      {
        id: "e1_22",
        domain: "Govern – Health",
        type: "multiple",
        question: "A CMDB Configuration Manager sets up a certification policy filter: Server table, OS contains 'Server' OR OS contains 'Linux'. Which operating systems are affected? (Choose 3)",
        options: [
          "AIX",
          "Windows Server 2022 Datacenter",
          "Linux CentOS",
          "Windows 2019 Datacenter"
        ],
        correct: [1, 2, 3],
        explanation: "The filter matches any OS containing 'Server' (Windows Server 2022 Datacenter, Windows 2019 Datacenter) or 'Linux' (Linux CentOS). AIX doesn't match either condition."
      },
      {
        id: "e1_23",
        domain: "CI Classes & Tables",
        type: "single",
        question: "A Configuration Manager needs to restrict the number of classes available in a CI reference field on an incident form. How does the Manager set Principal Classes?",
        options: [
          "By using the Principal Class check box on the CI Class Manager's Attributes tab",
          "By using the Principal Class check box on the CMDB Workspace",
          "By using the Principal Class attribute on the CI",
          "By using the Principal Class check box on the CI Class Manager's Basic Info tab"
        ],
        correct: [3],
        explanation: "Principal Classes are set using the Principal Class check box on the CI Class Manager's Basic Info tab."
      },
      {
        id: "e1_24",
        domain: "Insight – Reporting",
        type: "multiple",
        question: "A CMDB Administrator is comparing the Unified Map to the Service Mapping map. What are additional capabilities of the Unified Map? (Choose 2)",
        options: [
          "Visibility to an application and the host it is installed on",
          "Number of levels displayed on a map can be modified",
          "Map nodes can be filtered based on user preferences",
          "Map can be zoomed in and out"
        ],
        correct: [1, 2],
        explanation: "Unified Map offers additional capabilities: modifying the number of displayed levels and filtering map nodes based on user preferences."
      },
      {
        id: "e1_25",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "Which default user groups are available when setting up a CMDB Data Manager policy with Assignment type 'User Group Field'? (Choose 2)",
        options: [
          "Managed By Group",
          "Support Group",
          "Assignment Group",
          "Owned by Group"
        ],
        correct: [0, 1],
        explanation: "When setting up Data Manager policies with 'User Group Field' assignment type, Managed By Group and Support Group are the default options."
      },
      {
        id: "e1_26",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CMDB Administrator aims to utilize CSDM life cycle field mappings. What is the next step after selecting the Enable Life Cycle Sync button?",
        options: [
          "Fix the incorrect values in the Life Cycle Stage to match legacy values",
          "Activate the CSDM Life Cycle field mappings",
          "Resolve any incomplete field mappings identified in the Discrepancy Report"
        ],
        correct: [2],
        explanation: "After enabling Life Cycle Sync, the next step is to resolve any incomplete field mappings identified in the Discrepancy Report."
      },
      {
        id: "e1_27",
        domain: "Insight – Reporting",
        type: "single",
        question: "The Configuration Management team wants to use CMDB 360/Multisource CMDB for all CI data. What must be true for CMDB 360 to report on and analyze that data?",
        options: [
          "ServiceNow Discovery must be used to populate the CI data",
          "Reconciliation rules with priorities must be configured",
          "The CI data must go through the IRE",
          "The CI data must be from an authorized Service Graph Connector"
        ],
        correct: [2],
        explanation: "For CMDB 360/Multisource CMDB to report on data, the CI data must go through the IRE (Identification and Reconciliation Engine)."
      },
      {
        id: "e1_28",
        domain: "CMDB Architecture",
        type: "single",
        question: "A CMDB Administrator wants to ensure that only relevant CIs from managed classes are shown on Incident, Problem, and Change records. Which checkbox needs to be checked in CI Class Manager?",
        options: [
          "Principal Class",
          "Independent",
          "Extensible",
          "Main Record"
        ],
        correct: [0],
        explanation: "The Principal Class checkbox ensures only relevant CIs from managed classes appear on ITSM forms."
      },
      {
        id: "e1_29",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Where can an administrator perform Natural Language Queries (NLQ)?",
        options: [
          "CMDB Health Dashboard",
          "CMDB Workspace",
          "CMDB Data Manager",
          "CI Class Manager"
        ],
        correct: [1],
        explanation: "Natural Language Queries (NLQ) can be performed in the CMDB Workspace."
      },
      {
        id: "e1_30",
        domain: "CMDB Architecture",
        type: "single",
        question: "A Windows server is reclassified from the Server table to the Windows Server table when processed through IRE. Which process occurred?",
        options: [
          "Class Switch",
          "Class Change",
          "Class Upgrade",
          "Class Downgrade"
        ],
        correct: [0],
        explanation: "When a CI is reclassified from one table to another through IRE, it's called a Class Switch."
      },
      {
        id: "e1_31",
        domain: "Govern – Health",
        type: "multiple",
        question: "How do CMDB management tools and features within the CMDB governance pillar help organizations? (Choose 2)",
        options: [
          "Assist integration choices",
          "Gain visibility and control",
          "Enhanced Service Management operations",
          "Reduced hardware costs"
        ],
        correct: [1, 2],
        explanation: "CMDB governance tools help organizations gain visibility and control of their CI data and enhance Service Management operations."
      },
      {
        id: "e1_32",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "A Configuration Manager wants to manage manually maintained data attributes of CIs. Which group values are automatically synchronized on CIs using Technology Management Offerings and dynamic CI groups? (Choose 2)",
        options: [
          "Change group",
          "CMDB group",
          "Approval group",
          "Support group"
        ],
        correct: [0, 3],
        explanation: "Change group and Support group values are automatically synchronized on CIs via Technology Management Offerings and dynamic CI groups."
      },
      {
        id: "e1_33",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CSDM Data Manager needs metrics on the alignment of Technology Management Services and Technology Management Offerings with best practices. Which tab in the CSDM Data Foundation Dashboard provides this information?",
        options: [
          "Crawl",
          "Walk",
          "Fly",
          "Run"
        ],
        correct: [1],
        explanation: "The Walk tab provides metrics on alignment of Technology Management Services and Offerings with best practices."
      },
      {
        id: "e1_34",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CMDB Administrator needs to define a new CI class to track new equipment. Which action adds a new CI class and ensures proper CMDB structure integration?",
        options: [
          "Use Service Catalog to define the new CI class",
          "Create a new CI class in CI Class Manager and configure table inheritance from a relevant parent class",
          "Edit an existing CI class and add new fields",
          "Create a new CI class in CI Class Manager but avoid setting up inheritance"
        ],
        correct: [1],
        explanation: "Best practice is to create a new CI class in CI Class Manager with proper table inheritance from a relevant parent class."
      },
      {
        id: "e1_35",
        domain: "Govern – Dashboards",
        type: "single",
        question: "A CMDB Administrator seeks to understand tools for preventing and remediating duplicate CIs. Which tool offers a solution to resolve de-duplication tasks in bulk?",
        options: [
          "CMDB Health Dashboard",
          "De-Duplication Tasks",
          "De-Duplication Templates",
          "Duplicate CI Remediator"
        ],
        correct: [2],
        explanation: "De-Duplication Templates offer a solution to resolve de-duplication tasks in bulk."
      },
      {
        id: "e1_36",
        domain: "CSDM – Domains & Objects",
        type: "multiple",
        question: "What are the characteristics or functions of ServiceNow IntegrationHub ETL? (Choose 2)",
        options: [
          "Integrates third-party data into the CMDB or into non-CMDB tables",
          "Performs discovery data collection and updates the CMDB",
          "Uses the IRE to process and integrate data",
          "Imports Microsoft SCCM/Intune data into the CMDB"
        ],
        correct: [0, 2],
        explanation: "IntegrationHub ETL integrates third-party data into CMDB/non-CMDB tables and uses IRE to process data."
      },
      {
        id: "e1_37",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A CMDB Administrator needs to ingest relevant data from Microsoft SCCM into the CMDB. Which ingestion method brings the fastest time to value?",
        options: [
          "Import Sets",
          "Agent Client Collector",
          "Service Graph Connectors",
          "IntegrationHub ETL"
        ],
        correct: [2],
        explanation: "Service Graph Connectors provide the fastest time to value for ingesting data from standard sources like Microsoft SCCM."
      },
      {
        id: "e1_38",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator would like to minimize stale CIs in the CMDB. Which CMDB Health Dashboard scorecard displays this information?",
        options: [
          "Completeness",
          "Correctness",
          "Compliance"
        ],
        correct: [1],
        explanation: "The Correctness scorecard includes the Staleness metric which identifies stale CIs."
      },
      {
        id: "e1_39",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Two new CI records are imported. CI1's name matches an existing CI. CI2's IP address matches an existing CI. Based on identification rules with 'name' as a criterion attribute, which is correct?",
        options: [
          "Both will be updated with matching records",
          "CI1 will be updated; CI2 will be inserted as new",
          "CI1 will be inserted as new; CI2 will be updated",
          "Both will be inserted as new records"
        ],
        correct: [1],
        explanation: "CI1 matches on 'name' (a criterion attribute) so it updates. CI2's IP address is not a criterion attribute, so it's inserted as new."
      },
      {
        id: "e1_40",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "A CMDB Administrator utilizing the CMDB Data Foundations Dashboard wants to run a playbook. Which types of documentation can they expect? (Choose 2)",
        options: [
          "Problem Analysis",
          "Root Cause",
          "Problem Overview",
          "Automated Remediations"
        ],
        correct: [0, 2],
        explanation: "Playbooks provide Problem Analysis and Problem Overview documentation to help administrators troubleshoot issues."
      },
      {
        id: "e1_41",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "Which definition best describes an Application Service?",
        options: [
          "Logical representation of a deployed system or application stack",
          "Published to Service Owners and underpins one or more business or application services",
          "Published to Business Users and underpins one or more business capabilities"
        ],
        correct: [0],
        explanation: "An Application Service is a logical representation of a deployed system or application stack."
      },
      {
        id: "e1_42",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator knows that the CMDB Data Foundation Dashboard is a resource to monitor and improve data quality. What is a benefit of this dashboard?",
        options: [
          "Provides the ability to configure health-related metrics",
          "Provides key health-related metrics to make decisions",
          "Provides the ability to resolve certification policy tasks"
        ],
        correct: [1],
        explanation: "The CMDB Data Foundation Dashboard provides key health-related metrics to make informed decisions about data quality."
      },
      {
        id: "e1_43",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Why would a CMDB Manager use CMDB 360/Multisource CMDB?",
        options: [
          "To identify CI attributes from multiple data sources",
          "To ingest data from multiple data sources using Service Graph Connectors",
          "To ingest data from multiple data sources using Import Sets",
          "To populate the CMDB from multiple data sources"
        ],
        correct: [0],
        explanation: "CMDB 360/Multisource CMDB is used to identify and compare CI attributes from multiple data sources."
      },
      {
        id: "e1_44",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "The Configuration Management team wants to confirm that all servers in the CMDB actually exist in the data center. Which CMDB Data Manager policy type would the team create?",
        options: [
          "Attestation",
          "Delete",
          "Retire",
          "Archive",
          "Certification"
        ],
        correct: [0],
        explanation: "Attestation policies confirm that CIs in the CMDB actually exist and are accurate in the real environment."
      },
      {
        id: "e1_45",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB Administrator has similar de-duplication tasks that need to be remediated in bulk. How does the Administrator achieve this?",
        options: [
          "Configure and run a custom de-duplication background script",
          "Create and run a de-duplication template",
          "Create de-duplication tasks manually and remediate each",
          "Utilize the Duplicate CI Remediator Wizard"
        ],
        correct: [1],
        explanation: "De-duplication templates allow bulk remediation of similar de-duplication tasks."
      },
      {
        id: "e1_46",
        domain: "Govern – Health",
        type: "single",
        question: "The CMDB Configuration Management team wants to manage de-duplication tasks from IRE. In which area of the CMDB Workspace can they locate these tasks?",
        options: [
          "Important actions tile under the Home tab",
          "Total status tile under the My Work tab",
          "CMDB feature adoption tile under the Insights tab"
        ],
        correct: [0],
        explanation: "De-duplication tasks from IRE can be found under the Important actions tile on the Home tab of CMDB Workspace."
      },
      {
        id: "e1_47",
        domain: "CMDB Architecture",
        type: "single",
        question: "A Configuration Management team has decided to start using CMDB 360/Multisource CMDB. Which system property must be enabled?",
        options: [
          "glide.identification_engine.multisource_enabled",
          "glide.identification_engine.multisource.query.max.limit",
          "glide.identification_engine.multisource_cmdb_ci_enabled",
          "glide.identification_engine.multisource_non_cmdb_ci_enabled"
        ],
        correct: [0],
        explanation: "The glide.identification_engine.multisource_enabled system property must be enabled to use CMDB 360."
      },
      {
        id: "e1_48",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Configuration Management Governance team is transitioning from legacy CMDB status fields to CSDM life cycle status fields. Which table can be modified?",
        options: [
          "Life Cycle Stages [life_cycle_stage]",
          "Life Cycle Mapping [life_cycle_mapping]",
          "Life Cycle Controls [life_cycle_control]",
          "Life Cycle Stage Status [life_cycle_stage_status]"
        ],
        correct: [1],
        explanation: "The Life Cycle Mapping [life_cycle_mapping] table can be modified to map legacy status fields to CSDM life cycle status fields."
      },
      {
        id: "e1_49",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB Administrator has imported data from a third-party source using a Service Graph Connector and wants to review field-to-field mappings. Which feature will show that information?",
        options: [
          "Integration Hub",
          "CMDB Integrations Dashboard",
          "IntegrationHub ETL"
        ],
        correct: [2],
        explanation: "IntegrationHub ETL shows the field-to-field mappings for Service Graph Connector imports."
      },
      {
        id: "e1_50",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "A CMDB Administrator is considering using playbooks on the CMDB Data Foundation Dashboard. What are the benefits? (Choose 2)",
        options: [
          "Offers insight into downstream impacts of poorly performing metrics",
          "Offers remediation templates to improve poorly performing metrics",
          "Offers remediation options to address and improve poorly performing metrics",
          "Offers automated scripts to resolve poorly performing metrics"
        ],
        correct: [1, 2],
        explanation: "Playbooks offer remediation templates and remediation options to address and improve poorly performing metrics."
      },
      {
        id: "e1_51",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator is managing group data from both CI Class Manager and a Technical Service Offering. CI Class Manager: Managed by Group = Enterprise IT Services. Technical Service Offering: Managed by Group = Windows Support; Change Group = Change Management Team. What would be the Managed By Group?",
        options: [
          "Enterprise IT Services",
          "Change Management Team",
          "Windows Support"
        ],
        correct: [2],
        explanation: "Technical Service Offering values take precedence over CI Class Manager values for group fields. The Managed By Group would be Windows Support."
      },
      {
        id: "e1_52",
        domain: "Govern – Dashboards",
        type: "single",
        question: "A CMDB Administrator viewing the CMDB Data Foundations Dashboard notices the Unique Locations Result percentage is low. What is the recommended process?",
        options: [
          "Retain the location matching the organization's standard naming convention and delete the duplicate",
          "Review both locations, update CIs with the correct location and delete the duplicate",
          "Keep both locations as either can be used as a valid alternate",
          "Use the Duplicate CI Remediator to merge duplicate location records"
        ],
        correct: [1],
        explanation: "The recommended process is to review both locations, update CIs with the correct location, and then delete the duplicate."
      },
      {
        id: "e1_53",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "An Asset Manager wants to ensure Asset and CI records are synchronized automatically. How? (Choose 2)",
        options: [
          "Ensure the business rule to update Asset fields on change on the CI table is active",
          "Ensure scheduled jobs run during off-business hours",
          "Ensure the business rule to update CI fields on change on the asset table is active",
          "Ensure one-to-one physical mapping between Asset and CI"
        ],
        correct: [0, 2],
        explanation: "Both business rules (CI-to-Asset and Asset-to-CI) must be active to ensure automatic synchronization."
      },
      {
        id: "e1_54",
        domain: "Govern – Health",
        type: "single",
        question: "After a successful CMDB with integrated infrastructure data and Service Mapping, which field on a Change Request form is automatically populated after a CI is selected?",
        options: [
          "Managed by Group",
          "Change Group",
          "Assignment Group",
          "Support Group",
          "Assigned to"
        ],
        correct: [2],
        explanation: "The Assignment Group field on a Change Request is automatically populated when a CI that references an appropriate change group is selected."
      },
      {
        id: "e1_55",
        domain: "CI Classes & Tables",
        type: "multiple",
        question: "A Windows administration team wants to group CIs using CMDB groups. Which methods can be used? (Choose 2)",
        options: [
          "Tag-based queries",
          "Encoded queries",
          "Scripted queries",
          "Saved queries"
        ],
        correct: [0, 1],
        explanation: "CMDB groups can be created using Tag-based queries and Encoded queries."
      },
      {
        id: "e1_56",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB Administrator sees the Health Inclusion Rules tab in CI Class Manager. How are these rules utilized by the IRE?",
        options: [
          "To narrow the scope of CIs included in the identification process",
          "To reduce the data ingested into the CMDB",
          "To reconcile specific attributes based on data sources"
        ],
        correct: [0],
        explanation: "Health Inclusion Rules narrow the scope of CIs included in the health identification process."
      },
      {
        id: "e1_57",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A health organization must track regulated patient information and its relation to Business Applications. Which action does CSDM recommend?",
        options: [
          "Classify data on each database and map via relationships to the Business Application",
          "Create fields on the Business Application record to mark patient information",
          "Create an Information Object to represent patient information and link it to the Business Application"
        ],
        correct: [2],
        explanation: "CSDM recommends creating Information Objects to represent regulated data and linking them through relationships to Business Applications."
      },
      {
        id: "e1_58",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A data center has many servers. The CMDB Administrator wants to confirm that all servers exist. Which Data Manager policy type?",
        options: [
          "Promotion",
          "Verification",
          "Attestation",
          "Certification"
        ],
        correct: [2],
        explanation: "Attestation policy type confirms that CIs actually exist in the real environment."
      },
      {
        id: "e1_59",
        domain: "CMDB Architecture",
        type: "single",
        question: "Which is the starting prefix for all custom CMDB tables?",
        options: [
          "cmdb_ci",
          "u_cmdb_ci",
          "u_ci_cmdb",
          "ci_cmdb"
        ],
        correct: [1],
        explanation: "The starting prefix for all custom CMDB tables is u_cmdb_ci, following ServiceNow naming conventions."
      },
      {
        id: "e1_60",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "ServiceNow Event Management benefits from a well-maintained CMDB. What are key advantages? (Choose 2)",
        options: [
          "Mapped services provide visibility to users consuming the service",
          "Binding of alerts to specific CIs",
          "Correlation of alerts to knowledge base articles",
          "Mapped services provide visibility to the business impact of an alert"
        ],
        correct: [1, 3],
        explanation: "Event Management benefits from binding alerts to specific CIs and providing visibility to the business impact of alerts through mapped services."
      },
      {
        id: "e1_61",
        domain: "CMDB Architecture",
        type: "multiple",
        question: "A Configuration Manager needs to update identification rules. Where can they view and configure existing rules? (Choose 2)",
        options: [
          "API Integrations",
          "IRE Application",
          "CI Class Manager",
          "CI Identifiers module"
        ],
        correct: [2, 3],
        explanation: "Identification rules can be viewed and configured in both the CI Class Manager and the CI Identifiers module."
      },
      {
        id: "e1_62",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which application service type is recommended for mission-critical application services that require a precise approach using patterns?",
        options: [
          "Service Mapping (Top-down)",
          "Service Mapping (Connection Suggestion)",
          "Tag-Based",
          "Dynamic CI Group"
        ],
        correct: [0],
        explanation: "Service Mapping (Top-down) is recommended for mission-critical services requiring precise pattern-based mapping."
      },
      {
        id: "e1_63",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A hospital has received a new CT Scanner. The team created a catalog item for scheduling. What CSDM domain should the catalog item be mapped to?",
        options: [
          "Design and Planning (Design)",
          "Build and Integration (Build)",
          "Service Delivery (Manage Technical Service)",
          "Foundation",
          "Service Consumption (Sell/Consume)"
        ],
        correct: [4],
        explanation: "Catalog items for users to request/consume map to the Service Consumption (Sell/Consume) domain."
      },
      {
        id: "e1_64",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "An Enterprise Architect of a financial services company wants to track their capabilities. Which CSDM 5 domain is used?",
        options: [
          "Foundation",
          "Build and Integration (Build)",
          "Design and Planning (Design)",
          "Service Consumption (Sell/Consume)",
          "Service Delivery (Manage Technical)"
        ],
        correct: [2],
        explanation: "Capabilities are tracked in the Design and Planning (Design) domain of CSDM."
      },
      {
        id: "e1_65",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which field is used to calculate the staleness metric duration?",
        options: [
          "Last modified on (last_modified)",
          "Created (sys_created_on)",
          "Updated (sys_updated_on)",
          "First discovered (first_discovered)",
          "Most recent discovery (last_discovery)"
        ],
        correct: [4],
        explanation: "The Most recent discovery (last_discovery) field is used to calculate the staleness metric duration."
      },
      {
        id: "e1_66",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CMDB Architect intends to populate the CMDB using CSDM guidance for the Crawl Stage. Which key stakeholders should be involved?",
        options: [
          "Business Service Manager, Technology Service Owner",
          "Application Owner, Application Service Owner",
          "Customer Service Manager, Infrastructure Manager"
        ],
        correct: [0],
        explanation: "For the CSDM Crawl Stage, Business Service Manager and Technology Service Owner are the key stakeholders."
      },
      {
        id: "e1_67",
        domain: "Govern – Dashboards",
        type: "single",
        question: "A CMDB Administrator sees that ServiceNow offers Remediation Playbooks on the CMDB Data Foundations Dashboard. How can Playbooks assist?",
        options: [
          "Automatically track CMDB issues and output metrics",
          "Be installed to automatically fix issues",
          "Help analyze and fix issues"
        ],
        correct: [2],
        explanation: "Playbooks help analyze and fix CMDB data quality issues by providing structured guidance."
      },
      {
        id: "e1_68",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the relationship between an application and a server?",
        options: [
          "Application > Uses::Used by > Server",
          "Application > Runs::Runs On > Server",
          "Application > Runs on::Runs > Server",
          "Application > Used by::Uses > Server"
        ],
        correct: [1],
        explanation: "The correct relationship is Application > Runs::Runs On > Server."
      },
      {
        id: "e1_69",
        domain: "Govern – Health",
        type: "single",
        question: "An organization needs to maintain non-discoverable attributes like warranty expiration dates for hardware CIs. Which method ensures accurate maintenance?",
        options: [
          "Create a new CI class for non-discoverable attributes",
          "Use the CMDB Reconciliation Engine to update the attributes",
          "Use a scheduled data import from an external source"
        ],
        correct: [2],
        explanation: "A scheduled data import from an external source is the proper method to maintain non-discoverable attributes."
      },
      {
        id: "e1_70",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Service Desk Manager wants to use the Unified Map to find active incidents or problems for a selected CI. Which panel gives visibility?",
        options: [
          "Overview",
          "Application services",
          "Related items",
          "Attributes"
        ],
        correct: [2],
        explanation: "The Related items panel on the Unified Map shows active incidents, problems, and other related items for a selected CI."
      },
      {
        id: "e1_71",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A Service Portfolio Manager wants to know what Application Services their Business Service Offerings depend on. What CSDM stage maps this?",
        options: [
          "Fly",
          "Crawl",
          "Foundation",
          "Run",
          "Walk"
        ],
        correct: [4],
        explanation: "The Walk stage of CSDM maps the relationship between Business Service Offerings and Application Services."
      },
      {
        id: "e1_72",
        domain: "Govern – Dashboards",
        type: "single",
        question: "A CMDB Administrator needs to track which CIs and CI classes are missing key data. Which CMDB Health Dashboard scorecard supports this?",
        options: [
          "Compliance",
          "Correctness",
          "Completeness"
        ],
        correct: [2],
        explanation: "The Completeness scorecard tracks CIs and CI classes missing key data (required and recommended fields)."
      },
      {
        id: "e1_73",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A team member ensures accuracy and completeness of CI data, maintains data quality, and resolves discrepancies. Which role is responsible?",
        options: [
          "Service Owner",
          "CMDB Architect",
          "Configuration Manager",
          "IT Asset Manager"
        ],
        correct: [2],
        explanation: "The Configuration Manager is responsible for ensuring accuracy, completeness, quality, and resolving discrepancies in CI data."
      },
      {
        id: "e1_74",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator needs insights into how their CMDB is configured according to ServiceNow recommended practice. Which should be used?",
        options: [
          "CMDB Data Foundation Dashboard",
          "CMDB Workspace",
          "CMDB Health Dashboard",
          "CMDB Data Manager"
        ],
        correct: [0],
        explanation: "The CMDB Data Foundation Dashboard provides insights on CMDB configuration alignment with ServiceNow recommended practices."
      },
      {
        id: "e1_75",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A customer wants to model business applications capturing PII data. Based on these requirements, which CMDB class should be leveraged?",
        options: [
          "Business Capability",
          "API Component",
          "Information Object",
          "Data Classification"
        ],
        correct: [2],
        explanation: "Information Object is the CSDM class used to represent and track PII and other sensitive data types related to Business Applications."
      }
    ]
  },
  "cisdf-exam2": {
    name: "CIS-DF Practice Exam 2 (67 Questions)",
    questions: [
      {
        id: "e2_1",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Architect intends to build a CMDB using CSDM guidance. Which CMDB tables will the architect use to build the CSDM Sell/Consume domain?",
        options: [
          "Business Service Offering, Business Service",
          "Business Capability, Information Object, Business Application",
          "Application Service, Technology Management Service, Technology Management Offering"
        ],
        correct: [0],
        explanation: "The Sell/Consume domain uses Business Service Offering and Business Service tables."
      },
      {
        id: "e2_2",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which application service type is recommended for mission-critical application services that require a precise approach using patterns?",
        options: [
          "Service Mapping (Connection Suggestion)",
          "Service Mapping (Top-down)",
          "Tag-Based",
          "Dynamic CI Group"
        ],
        correct: [1],
        explanation: "Service Mapping (Top-down) is recommended for mission-critical application services requiring precise pattern-based mapping."
      },
      {
        id: "e2_3",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator would like to minimize stale CIs in the CMDB. Which CMDB Health Dashboard scorecard displays this information?",
        options: [
          "Completeness",
          "Correctness",
          "Compliance"
        ],
        correct: [1],
        explanation: "The Correctness scorecard includes the Staleness metric which identifies stale CIs."
      },
      {
        id: "e2_4",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A CMDB Data Owner wants better insights on data sources. After installing Service Graph Connector Central plugin, which workspace has the new tab?",
        options: [
          "Service Graph Connector Workspace",
          "CMDB Workspace",
          "Discovery Admin Workspace"
        ],
        correct: [1],
        explanation: "After installing the Service Graph Connector Central plugin, the new tab is available in the CMDB Workspace."
      },
      {
        id: "e2_5",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A Configuration Manager needs a policy to remove records from a CI Class while retaining the ability to restore them within a specified period. Which policy type?",
        options: [
          "Certification",
          "Delete",
          "Retire",
          "Archive"
        ],
        correct: [3],
        explanation: "Archive policy removes records but retains the ability to restore them within a specified period."
      },
      {
        id: "e2_6",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB Administrator is asked to clean up CMDB duplicates. What is the preferred way to manage this?",
        options: [
          "My Tasks in the Application Navigator",
          "The de-duplication task module",
          "The de-duplication dashboard on the CMDB workspace"
        ],
        correct: [2],
        explanation: "The de-duplication dashboard on the CMDB workspace is the preferred centralized location for managing duplicates."
      },
      {
        id: "e2_7",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A Business Relationship Manager wants to implement Service Portfolio Management (SPM) and present offerings to business consumers. Which CSDM Domain?",
        options: [
          "Build and Integration (Build)",
          "Service Consumption (Sell/Consume)",
          "Design and Planning (Design)",
          "Service Delivery"
        ],
        correct: [1],
        explanation: "Service Portfolio Management and presenting offerings to consumers aligns with the Service Consumption (Sell/Consume) domain."
      },
      {
        id: "e2_8",
        domain: "Insight – Reporting",
        type: "single",
        question: "A Service Owner needs to view related items like Active Incidents and Planned Changes on the Unified Map home node. Which work area?",
        options: [
          "Tool box",
          "Map",
          "Contextual side panel",
          "Content controls"
        ],
        correct: [2],
        explanation: "The Contextual side panel on the Unified Map shows related items like Active Incidents and Planned Changes."
      },
      {
        id: "e2_9",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "Which are CMDB Data Manager end of life policy types? (Choose 2)",
        options: [
          "Retire",
          "Lost",
          "Decommission",
          "Disposed",
          "Archive"
        ],
        correct: [0, 4],
        explanation: "Retire and Archive are the CMDB Data Manager end of life policy types."
      },
      {
        id: "e2_10",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "A CMDB Administrator wants to leverage the CMDB Data Foundations Dashboard. What are benefits? (Choose 2)",
        options: [
          "Has a framework to create custom metrics for the CMDB",
          "Checks that important data is valid and properly configured",
          "Provides playbooks to assist in remediation of potential risks",
          "Uses automation to remediate potential risks"
        ],
        correct: [1, 3],
        explanation: "The dashboard checks that important data is valid and properly configured, and uses automation to remediate potential risks."
      },
      {
        id: "e2_11",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Configuration Manager intends to implement Data Manager delete and archive policies for servers in the New York datacenter. In which lifecycle state would servers be affected?",
        options: [
          "End of Life - Retired",
          "Missing - Stolen",
          "Inventory - Available",
          "In any lifecycle state"
        ],
        correct: [0],
        explanation: "Delete and archive policies only affect servers in the End of Life - Retired lifecycle state."
      },
      {
        id: "e2_12",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "A Configuration Manager wants to explore CMDB 360 saved queries. What insights are gained? (Choose 2)",
        options: [
          "Unique CIs created from different data sources",
          "Gaps in attribute data from different data sources",
          "Different attribute values from different data sources",
          "Orphan CIs created from different data sources",
          "Duplicate CIs from different data sources"
        ],
        correct: [1, 2],
        explanation: "CMDB 360 saved queries reveal gaps in attribute data and different attribute values from different data sources."
      },
      {
        id: "e2_13",
        domain: "Govern – Health",
        type: "single",
        question: "The CMDB team wants to manage de-duplication tasks from IRE. Where in the CMDB Workspace can they locate these?",
        options: [
          "Total status tile under My Work tab",
          "CMDB feature adoption tile under Insights tab",
          "Important actions tile under Home tab"
        ],
        correct: [2],
        explanation: "De-duplication tasks from IRE are located under the Important actions tile on the Home tab."
      },
      {
        id: "e2_14",
        domain: "Govern – Health",
        type: "single",
        question: "An organization needs to maintain non-discoverable attributes like warranty expiration dates. Which method ensures accurate maintenance?",
        options: [
          "Use a scheduled data import from an external source",
          "Create a new CI class specifically for non-discoverable attributes",
          "Use the CMDB Reconciliation Engine to update the attributes"
        ],
        correct: [0],
        explanation: "A scheduled data import from an external source is the proper method for maintaining non-discoverable attributes."
      },
      {
        id: "e2_15",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A Manager needs information on establishing relationships between Infrastructure CIs, Technology Management Offerings, and Application Services. Which CSDM domain?",
        options: [
          "Build and Integration (Build)",
          "Foundation",
          "Design and Planning (Design)",
          "Service Consumption (Sell/Consume)",
          "Service Delivery (Manage Technical Services)"
        ],
        correct: [4],
        explanation: "Service Delivery (Manage Technical Services) covers relationships between infrastructure CIs, offerings, and application services."
      },
      {
        id: "e2_16",
        domain: "Govern – Dashboards",
        type: "single",
        question: "Which tool offers insight into duplicate CIs within the CMDB?",
        options: [
          "De-Duplication Tasks",
          "CMDB Health Dashboard Correctness Scorecard",
          "De-Duplication Templates",
          "Duplicate CI Remediator"
        ],
        correct: [1],
        explanation: "The CMDB Health Dashboard Correctness Scorecard offers insight into duplicate CIs within the CMDB."
      },
      {
        id: "e2_17",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "CMDB Data Foundations Dashboard shows low scores. Which actions can improve CMDB Health? (Choose 2)",
        options: [
          "Use the Remediation Playbooks linked beside each metric",
          "Focus on metrics with Critical and High priorities",
          "Remove non-operational and retired CIs",
          "Adjust metrics using exclusion rules to improve scores"
        ],
        correct: [0, 1],
        explanation: "Using Remediation Playbooks and focusing on Critical/High priority metrics are the recommended actions."
      },
      {
        id: "e2_18",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB Administrator needs the fastest time to value for importing Windows computer data from SCCM. Which tool?",
        options: [
          "Import set using JDBC data source connection to SCCM",
          "SCCM Usage Metering Spoke",
          "CMDB Service Graph Connector",
          "IntegrationHub ETL connection to SCCM"
        ],
        correct: [2],
        explanation: "CMDB Service Graph Connector provides the fastest time to value for standard data sources like SCCM."
      },
      {
        id: "e2_19",
        domain: "CSDM – Domains & Objects",
        type: "multiple",
        question: "An organization is updating the CMDB to include new IoT devices. Which roles are needed to add or remove Principal Classes? (Choose 2)",
        options: [
          "cmdb_query_builder",
          "personalize_dictionary",
          "sn_csdm_admin",
          "sn_cmdb_admin"
        ],
        correct: [1, 3],
        explanation: "The personalize_dictionary and sn_cmdb_admin roles are needed to add or remove classes from the Principal Class filter."
      },
      {
        id: "e2_20",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "The Configuration Management team wants to confirm that all servers are correctly associated with their location. Which Data Manager policy type?",
        options: [
          "Retire",
          "Delete",
          "Attestation",
          "Certification",
          "Archive"
        ],
        correct: [3],
        explanation: "Certification policies validate that specific attributes (like location association) of CIs are correct."
      },
      {
        id: "e2_21",
        domain: "Govern – Health",
        type: "single",
        question: "The Server class uses a dynamic reconciliation rule of 'lowest value' for Disk Space. The Windows Server class uses 'most reported'. Given: Tivoli 75, ServiceNow 75, LANDesk 50, Altiris 80. What value for Windows Server?",
        options: [
          "80",
          "75",
          "50"
        ],
        correct: [1],
        explanation: "For Windows Server using 'most reported' rule, 75 appears twice (Tivoli and ServiceNow), which is the most reported value."
      },
      {
        id: "e2_22",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "An Asset Manager wants Asset and CI records synchronized automatically. How? (Choose 2)",
        options: [
          "Ensure one-to-one physical mapping between Asset and CI",
          "Ensure the business rule to update Asset fields on change on the CI table is active",
          "Ensure scheduled jobs run during off-business hours",
          "Ensure the business rule to update CI fields on change on the asset table is active"
        ],
        correct: [1, 3],
        explanation: "Both business rules (CI-to-Asset updates and Asset-to-CI updates) must be active for automatic synchronization."
      },
      {
        id: "e2_23",
        domain: "CSDM – Relationships",
        type: "single",
        question: "User endpoint devices populate 'Assigned to' on Computer CIs. The Asset team wants it populated on the related Asset. What action?",
        options: [
          "Use the Asset-CI Field Mapping module to create a rule to replicate 'Assigned to'",
          "Configure a business rule on the computer table to script-populate the asset",
          "Hide the 'Assigned to' field on the asset and dot-walk to the CI"
        ],
        correct: [0],
        explanation: "The Asset-CI Field Mapping module is the proper way to sync field values between CIs and related Assets."
      },
      {
        id: "e2_24",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A retail organization needs incidents affecting customer-facing services resolved quickly. Which CSDM attribute prioritizes these services?",
        options: [
          "Assignment Group on the CI record",
          "Affected CIs in the Incident record",
          "Service classification in the Technical Service",
          "Business Criticality in the Service Offering"
        ],
        correct: [3],
        explanation: "Business Criticality in the Service Offering is used to prioritize customer-facing services for incident resolution."
      },
      {
        id: "e2_25",
        domain: "CSDM – Relationships",
        type: "single",
        question: "The Change Management team wants to implement a Change across multiple CIs at the same time. Which field needs to be populated with a dynamic CI group?",
        options: [
          "Configuration Item",
          "Business Service",
          "Service Offering"
        ],
        correct: [0],
        explanation: "The Configuration Item field on the Change Request can be populated with a dynamic CI group for changes across multiple CIs."
      },
      {
        id: "e2_26",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A company wants to track regulatory compliance. What is the purpose of an information object in CSDM?",
        options: [
          "Describes data in general on a group of Configuration Items",
          "Describes the logical data to the Business Applications",
          "Describes data exchanged between an API interface and an Application"
        ],
        correct: [1],
        explanation: "An information object describes the logical data to the Business Applications, useful for tracking regulatory compliance."
      },
      {
        id: "e2_27",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Where can an administrator perform Natural Language Queries (NLQ)?",
        options: [
          "CMDB Data Manager",
          "CI Class Manager",
          "CMDB Workspace",
          "CMDB Health Dashboard"
        ],
        correct: [2],
        explanation: "Natural Language Queries (NLQ) can be performed in the CMDB Workspace."
      },
      {
        id: "e2_28",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Two new CIs are imported. CI1's name matches an existing CI. CI2's IP matches an existing CI. Based on identification rules with 'name' as criterion, which is correct?",
        options: [
          "CI1 will be updated; CI2 will be inserted as new",
          "CI1 and CI2 both inserted as new"
        ],
        correct: [0],
        explanation: "CI1 matches on 'name' (criterion attribute) so it updates. CI2's IP is not a criterion attribute, so it's inserted as new."
      },
      {
        id: "e2_29",
        domain: "CI Classes & Tables",
        type: "single",
        question: "A CMDB Administrator is working in CI Class Manager on the Basic Info tab. How can the class be set as a Principal Class?",
        options: [
          "Click the Principal Class UI Action button",
          "Check the Principal Class check box",
          "Select 'Yes' from the Principal Class choice list"
        ],
        correct: [1],
        explanation: "On the Basic Info tab, you check the Principal Class check box to set a class as a Principal Class."
      },
      {
        id: "e2_30",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Configuration Manager implementing end-to-end service modeling wants guidance on status and playbooks. What does the Manager reference?",
        options: [
          "CMDB Data Foundation Dashboard",
          "CMDB Workspace",
          "CSDM Data Foundation Dashboard",
          "Service Mapping Data Foundation Dashboard"
        ],
        correct: [2],
        explanation: "The CSDM Data Foundation Dashboard provides guidance on service modeling status and playbooks."
      },
      {
        id: "e2_31",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "The Incident Process Owner asks which CSDM classes are used on the Incident form. Which are appropriate? (Choose 2)",
        options: [
          "Business Application",
          "Service Offering",
          "Application Service",
          "Service Portfolio"
        ],
        correct: [1, 2],
        explanation: "Service Offering and Application Service are the CSDM classes used on the Incident form."
      },
      {
        id: "e2_32",
        domain: "CMDB Architecture",
        type: "single",
        question: "A CMDB Administrator needs an application identification rule that considers the same application installed more than once on the same server. Which criterion attribute?",
        options: [
          "Configuration File Name",
          "Configuration File Path",
          "Class",
          "Version",
          "Port"
        ],
        correct: [1],
        explanation: "Configuration File Path uniquely identifies different installations of the same application on the same server."
      },
      {
        id: "e2_33",
        domain: "CMDB Architecture",
        type: "single",
        question: "Where can a CMDB 360/Multisource CMDB Saved Query be viewed and created in the CMDB Workspace?",
        options: [
          "CMDB Query Builder",
          "Coverage window on the CMDB 360 tab",
          "Saved queries window on the CMDB 360 tab",
          "Saved queries window on the Insights tab"
        ],
        correct: [2],
        explanation: "CMDB 360 Saved Queries are viewed and created in the Saved queries window on the CMDB 360 tab."
      },
      {
        id: "e2_34",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB CI Class Owner responsible for Windows Servers needs to manage the class. Which CI Class Manager feature helps?",
        options: [
          "Search CI Classes",
          "Pinned Classes",
          "CI Favorites"
        ],
        correct: [1],
        explanation: "Pinned Classes allows CI Class Owners to quickly access classes they frequently manage."
      },
      {
        id: "e2_35",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Configuration Management Governance team is transitioning from legacy CMDB status fields to CSDM life cycle status fields. Which table can be modified?",
        options: [
          "Life Cycle Stages [life_cycle_stage]",
          "Life Cycle Controls [life_cycle_control]",
          "Life Cycle Stage Status [life_cycle_stage_status]",
          "Life Cycle Mapping [life_cycle_mapping]"
        ],
        correct: [3],
        explanation: "The Life Cycle Mapping [life_cycle_mapping] table can be modified to transition from legacy to CSDM life cycle fields."
      },
      {
        id: "e2_36",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB Administrator needs to prevent duplicate CI creation from import sets loading vendor shipment files. How?",
        options: [
          "Create comparison rules in the IRE",
          "Use CMDBTransformUtil API in the transform script",
          "Set the system property to utilize the IRE within transform maps",
          "Set the coalesce on two mappings within the transform map"
        ],
        correct: [3],
        explanation: "Setting coalesce on key field mappings in the transform map prevents duplicate creation during import."
      },
      {
        id: "e2_37",
        domain: "Insight – Reporting",
        type: "single",
        question: "The CMDB Health Dashboard is based on three KPIs. Which KPI does 'Required fields' belong to?",
        options: [
          "Correctness",
          "Compliance",
          "Completeness"
        ],
        correct: [2],
        explanation: "Required fields is a metric under the Completeness KPI of the CMDB Health Dashboard."
      },
      {
        id: "e2_38",
        domain: "CMDB Architecture",
        type: "single",
        question: "When setting up CMDB 360, which system property enables capturing CMDB 360 data for CIs from non-CMDB classes?",
        options: [
          "glide.identification_engine.multisource_enabled",
          "glide.identification_engine.multisource_cmdb_ci_enabled",
          "glide.cmdb.logger.source.cmdb_multisource",
          "glide.identification_engine.multisource.recompute.max.ci.limit"
        ],
        correct: [1],
        explanation: "glide.identification_engine.multisource_cmdb_ci_enabled enables capturing CMDB 360 data for CIs from non-CMDB classes."
      },
      {
        id: "e2_39",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator notices CIs do not have a support group. How can the support group be automatically populated and maintained?",
        options: [
          "Dynamic CI group",
          "Technology Management Service (Technical Service)",
          "CI Class Manager",
          "Technology Management Service Offering (Technical Service Offering)"
        ],
        correct: [1],
        explanation: "Technology Management Service (Technical Service) automatically populates and maintains the support group on CI records."
      },
      {
        id: "e2_40",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Where does a user review and manage generated tasks after configuring CMDB Data Manager policies?",
        options: [
          "CMDB Health Dashboard > Duplicate CIs tab",
          "CMDB Workspace > My Work tab",
          "CMDB Workspace > Management tab",
          "CMDB Health Dashboard > Audit tab"
        ],
        correct: [1],
        explanation: "Generated tasks from CMDB Data Manager policies are reviewed and managed in the CMDB Workspace > My Work tab."
      },
      {
        id: "e2_41",
        domain: "Govern – Health",
        type: "multiple",
        question: "A global enterprise integrates data from multiple discovery sources, causing duplicate and inconsistent CIs. What actions does the CMDB team take? (Choose 2)",
        options: [
          "Use CI Class Manager to establish standardized CI classes and attributes",
          "Allow each source to define its own CI class",
          "Implement identification and reconciliation rules to avoid duplicates",
          "Create a custom script to manually adjust incoming data"
        ],
        correct: [0, 2],
        explanation: "Using CI Class Manager for standardization and implementing IRE rules prevents duplicates and inconsistencies."
      },
      {
        id: "e2_42",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A Configuration Manager in the CMDB Workspace wants to see how CIs are connected. Which tool can be used?",
        options: [
          "Relationship Map",
          "Unified Map",
          "Business Service Map"
        ],
        correct: [0],
        explanation: "The Relationship Map in CMDB Workspace shows how CIs are connected to each other."
      },
      {
        id: "e2_43",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB team has noticed hardware CIs missing serial numbers. They need a structured approach. Which accomplishes this?",
        options: [
          "CMDB Data Foundation Playbook",
          "CI Class Manager",
          "Service Graph Connectors"
        ],
        correct: [0],
        explanation: "CMDB Data Foundation Playbook provides structured guidance for addressing missing data like serial numbers."
      },
      {
        id: "e2_44",
        domain: "Ingest – Other Tools",
        type: "multiple",
        question: "A ServiceNow Administrator wants to implement Service Graph Connectors. Which categories of connectors are available? (Choose 2)",
        options: [
          "Workflow Automation",
          "Cloud",
          "DevOps",
          "Observability"
        ],
        correct: [1, 3],
        explanation: "Cloud and Observability are two of the main categories of Service Graph Connectors available."
      },
      {
        id: "e2_45",
        domain: "CMDB Architecture",
        type: "single",
        question: "Using CI Class Manager, the Tomcat identification rule uses Class and Install Directory. Which identifier entry configuration must be checked to attempt a match using the Application parent rule if Tomcat rule fails?",
        options: [
          "Applies to",
          "Independent",
          "Allow fallback to parent's rules",
          "Criterion attributes"
        ],
        correct: [2],
        explanation: "'Allow fallback to parent's rules' must be checked to attempt matching using the parent Application identification rule."
      },
      {
        id: "e2_46",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which product automatically identifies devices and applications in the network, populating the CMDB?",
        options: [
          "ServiceNow Discovery",
          "Service Graph Connectors",
          "Service Mapping",
          "Agent Client Collector (ACC)"
        ],
        correct: [0],
        explanation: "ServiceNow Discovery automatically identifies devices and applications in the network and populates the CMDB."
      },
      {
        id: "e2_47",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A Configuration Management team needs to prevent duplicate server records. Server records are identified via IRE. Where are identification rules configured?",
        options: [
          "CMDB Health Dashboard",
          "CMDB Workspace",
          "CMDB CI Class Manager",
          "CMDB Data Manager"
        ],
        correct: [2],
        explanation: "Identification rules for preventing duplicates are configured in the CMDB CI Class Manager."
      },
      {
        id: "e2_48",
        domain: "Govern – Health",
        type: "single",
        question: "Which factor is most critical for successfully operationalizing the CMDB in ServiceNow?",
        options: [
          "Establishing clear governance and continuously monitoring CMDB health",
          "Relying on automated discovery tools",
          "Populating the CMDB with as much data as possible",
          "Allowing IT teams to modify CMDB records as needed"
        ],
        correct: [0],
        explanation: "Clear governance and continuous health monitoring are the most critical factors for a successful CMDB."
      },
      {
        id: "e2_49",
        domain: "Govern – Health",
        type: "single",
        question: "A Configuration Management Process Owner needs policy tasks correctly assigned and aligned with the group attribute in CI Class Manager. Which field is recommended?",
        options: [
          "Approval group",
          "Managed by group",
          "Change group",
          "Support group"
        ],
        correct: [1],
        explanation: "Managed by group is the recommended field for policy task assignment alignment with CI Class Manager groups."
      },
      {
        id: "e2_50",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB CI Class Owner needs to change the icon for the UNIX Server class. Which CI Class Manager tab?",
        options: [
          "Basic Info",
          "Suggested Relationships",
          "CI List",
          "Attributes"
        ],
        correct: [0],
        explanation: "Class icons are managed on the Basic Info tab of CI Class Manager."
      },
      {
        id: "e2_51",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "An organization uses CMDB Query Builder to find application services with a database that has incidents and all related infrastructure. Which steps? (Choose 2)",
        options: [
          "Add a non-CMDB table to the query",
          "Use a Service Mapping Query to include non-CMDB tables like Incident",
          "Use a Service Mapping Query to find all incidents related to the database",
          "Use a CMDB Query to include application services and related infrastructure"
        ],
        correct: [2, 3],
        explanation: "Use a Service Mapping Query for incidents related to the database and a CMDB Query for application services and infrastructure."
      },
      {
        id: "e2_52",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB Administrator installed a Service Graph Connector and then customized the mappings. Which is a consequence?",
        options: [
          "Customized mappings are not supported by ServiceNow; customer supports their own customized SGC",
          "Customization prevents the SGC from executing without an approval record",
          "Fields populated by customization have a special tag in the CMDB"
        ],
        correct: [0],
        explanation: "Customizing an SGC means the customer is responsible for supporting those customizations; ServiceNow no longer supports them."
      },
      {
        id: "e2_53",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "Which ServiceNow solutions automatically create relationships between CI Applications that are part of an Application Service? (Choose 2)",
        options: [
          "IntegrationHub ETL",
          "Service Mapping",
          "Data Manager",
          "Event Management",
          "Discovery"
        ],
        correct: [1, 4],
        explanation: "Service Mapping and Discovery automatically create relationships between CI Applications within Application Services."
      },
      {
        id: "e2_54",
        domain: "Insight – Reporting",
        type: "single",
        question: "A Configuration Manager wants to use the CMDB Health Dashboard for a specific region but only sees overall scores. How to get regional scores?",
        options: [
          "Create CMDB groups with type 'health' by region",
          "Customize scheduled jobs to group results by region",
          "Activate 'Group scores by region' in health settings"
        ],
        correct: [0],
        explanation: "Creating CMDB groups with type 'health' by region allows viewing health scores for region-specific CIs."
      },
      {
        id: "e2_55",
        domain: "Govern – Dashboards",
        type: "single",
        question: "The CMDB Administrator group seeks to filter specific CI classes on the CMDB Health Dashboard. Which feature?",
        options: [
          "Health Inclusion Rules",
          "Data Refresh Rules",
          "Reconciliation Rules",
          "Identification Rules"
        ],
        correct: [0],
        explanation: "Health Inclusion Rules filter which CI classes are displayed on the CMDB Health Dashboard."
      },
      {
        id: "e2_56",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which CMDB management tool is an organization-built solution using transform maps?",
        options: [
          "Agent Client Collector",
          "ServiceNow Discovery",
          "Import Sets",
          "Service Graph Connector"
        ],
        correct: [2],
        explanation: "Import Sets is the organization-built solution that uses transform maps for data ingestion."
      },
      {
        id: "e2_57",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which shows the most complete list of CMDB Data Manager policy types?",
        options: [
          "Retire, Archive, Attestation, Certification, and Delete",
          "Archive and Delete",
          "Delete, Attestation, Retire, and Certification",
          "Attestation, Retire, and Certification"
        ],
        correct: [0],
        explanation: "The complete list includes Retire, Archive, Attestation, Certification, and Delete."
      },
      {
        id: "e2_58",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator wants to leverage dynamic reconciliation rules. Which feature must be enabled?",
        options: [
          "Reconciliation Rules",
          "CMDB Workspace",
          "CMDB Data Manager",
          "CMDB 360/Multisource CMDB"
        ],
        correct: [3],
        explanation: "CMDB 360/Multisource CMDB must be enabled to use dynamic reconciliation rules."
      },
      {
        id: "e2_59",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "How is the CMDB aligned to business processes? (Choose 2)",
        options: [
          "Extends service delivery management to all enterprise departments",
          "Enhances decision-making and operational efficiency across the organization",
          "Enables the CFO/CIO to track software licenses",
          "Provides a centralized view of configuration items and their relationships"
        ],
        correct: [1, 3],
        explanation: "The CMDB enhances decision-making/operational efficiency and provides a centralized CI/relationship view."
      },
      {
        id: "e2_60",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A Configuration Manager needs to ingest third-party CIs into the CMDB. Which method minimizes technical debt?",
        options: [
          "Table API",
          "Vendor-provided integration",
          "Service Graph Connector",
          "Import Sets and Transform Maps"
        ],
        correct: [2],
        explanation: "Service Graph Connector minimizes technical debt by providing a supported, standardized integration method."
      },
      {
        id: "e2_61",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the relationship between an application and a server?",
        options: [
          "Application > Runs on::Runs > Server",
          "Application > Uses::Used by > Server",
          "Application > Used by::Uses > Server",
          "Application > Runs::Runs On > Server"
        ],
        correct: [3],
        explanation: "The correct relationship is Application > Runs::Runs On > Server."
      },
      {
        id: "e2_62",
        domain: "CSDM – Relationships",
        type: "single",
        question: "How does a CMDB Administrator ensure data quality associated with CIs in the CMDB?",
        options: [
          "Data Quality Business Rule",
          "CMDB Workspace",
          "Data Quality Scheduled Job",
          "CMDB Audit Business Rule"
        ],
        correct: [2],
        explanation: "A Data Quality Scheduled Job is used to regularly ensure data quality for CIs in the CMDB."
      },
      {
        id: "e2_63",
        domain: "CSDM – Relationships",
        type: "single",
        question: "The ITSM Manager wants to use Technology Management Offerings to populate the support group. What CSDM stage?",
        options: [
          "Crawl",
          "Run",
          "Fly",
          "Walk",
          "Foundation"
        ],
        correct: [1],
        explanation: "Populating support groups through Technology Management Offerings is done in the Run stage of CSDM."
      },
      {
        id: "e2_64",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Configuration Manager is reviewing CI life cycle, mapping legacy values to CSDM life cycle stages. Where are these reviewed?",
        options: [
          "Life cycle properties",
          "Life cycle choice list",
          "Life cycle mappings"
        ],
        correct: [2],
        explanation: "Life cycle mappings is where legacy values are mapped to CSDM life cycle stages and statuses."
      },
      {
        id: "e2_65",
        domain: "Govern – Health",
        type: "multiple",
        question: "A CMDB Administrator is using the Duplicate CI Remediator. Which attributes identify the Main CI? (Choose 2)",
        options: [
          "Oldest Created",
          "Newest Created",
          "Least Related Items",
          "Most Related Items"
        ],
        correct: [0, 3],
        explanation: "The Main CI is identified by having the Oldest Created date and Most Related Items."
      },
      {
        id: "e2_66",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CMDB Administrator wants to use the CMDB and CSDM Data Foundations Dashboard. Where can it be obtained?",
        options: [
          "Free application on the ServiceNow Innovation Lab",
          "Paid application on the ServiceNow Store",
          "Free application on the ServiceNow Store",
          "Active by default"
        ],
        correct: [2],
        explanation: "The CMDB and CSDM Data Foundations Dashboard is a free application available on the ServiceNow Store."
      },
      {
        id: "e2_67",
        domain: "Govern – Dashboards",
        type: "single",
        question: "A CMDB Administrator viewing CMDB Data Foundations Dashboard notices low Unique Locations Result. What is the recommended fix?",
        options: [
          "Retain the location matching standard naming convention and delete the duplicate",
          "Keep both as valid alternates",
          "Review both locations, update CIs with correct location and delete duplicate",
          "Use Duplicate CI Remediator to merge duplicates"
        ],
        correct: [2],
        explanation: "Review both locations, update CIs with the correct one, and delete the duplicate."
      }
    ]
  },
  "maq-practice": {
    name: "140 MAQ Practice (10 Unique Questions)",
    questions: [
      {
        id: "mq_1",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What does CMDB completeness measure?",
        options: [
          "Accuracy of CI data",
          "Mandatory field population",
          "Duplicate CI count",
          "CI relationship depth"
        ],
        correct: [1],
        explanation: "CMDB completeness measures how well mandatory (required) fields are populated across CI records."
      },
      {
        id: "mq_2",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which role is accountable for CI class quality?",
        options: [
          "CMDB Admin",
          "CI Class Owner",
          "Change Manager",
          "ITSM Manager"
        ],
        correct: [1],
        explanation: "The CI Class Owner is accountable for the data quality and governance of their assigned CI classes."
      },
      {
        id: "mq_3",
        domain: "Govern – Health",
        type: "single",
        question: "Which tool is used for centralized CMDB governance?",
        options: [
          "CMDB Query Builder",
          "CMDB Workspace",
          "Service Mapping",
          "Import Sets"
        ],
        correct: [1],
        explanation: "CMDB Workspace is the centralized tool for CMDB governance, providing visibility into health, tasks, and management."
      },
      {
        id: "mq_4",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CMDB health metric identifies outdated data?",
        options: [
          "Correctness",
          "Compliance",
          "Timeliness",
          "Completeness"
        ],
        correct: [2],
        explanation: "Timeliness (staleness) is the CMDB health metric that identifies outdated or stale data that hasn't been updated recently."
      },
      {
        id: "mq_5",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What is the primary function of the Identification and Reconciliation Engine (IRE)?",
        options: [
          "Visualize CI relationships",
          "Prevent duplicate CIs",
          "Import external data",
          "Generate reports"
        ],
        correct: [1],
        explanation: "The primary function of the IRE is to prevent duplicate CIs by identifying and matching incoming data against existing records."
      },
      {
        id: "mq_6",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which tool provides agent-based discovery?",
        options: [
          "ServiceNow Discovery",
          "Import Sets",
          "Agent Client Collector (ACC)",
          "Service Mapping"
        ],
        correct: [2],
        explanation: "Agent Client Collector (ACC) is the agent-based discovery tool that runs on endpoints."
      },
      {
        id: "mq_7",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What is Service Mapping used for?",
        options: [
          "Discover hardware",
          "Map business services to infrastructure",
          "Import user records",
          "Create CI classes"
        ],
        correct: [1],
        explanation: "Service Mapping is used to map business services to their underlying infrastructure components."
      },
      {
        id: "mq_8",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Which feature allows querying CMDB using plain language?",
        options: [
          "CMDB Query Builder",
          "Natural Language Query (NLQ)",
          "Unified Map",
          "IntegrationHub"
        ],
        correct: [1],
        explanation: "Natural Language Query (NLQ) allows administrators to query CMDB data using plain language."
      },
      {
        id: "mq_9",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What is CSDM in ServiceNow?",
        options: [
          "A product",
          "A plugin",
          "A framework",
          "A discovery tool"
        ],
        correct: [2],
        explanation: "CSDM (Common Service Data Model) is a framework that provides prescriptive guidance for organizing data in ServiceNow."
      },
      {
        id: "mq_10",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "Which CSDM concept provides prescriptive guidance?",
        options: [
          "Free-form modeling",
          "Prescriptive framework",
          "Custom tables",
          "Manual CI creation"
        ],
        correct: [1],
        explanation: "CSDM provides a prescriptive framework with guidance on how to structure and organize data in ServiceNow."
      }
    ]
  },
  "image-dumps": {
    name: "ServiceNow Exam Dumps (22 Questions)",
    questions: [
      {
        id: "id_1",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "Which are business values of CMDB? (Choose 2)",
        options: [
          "Strengthening operational resiliency",
          "Automating maintenance for CI relationships",
          "Collecting and managing financial data",
          "Streamlining incident and change management"
        ],
        correct: [0, 3],
        explanation: "CMDB business values include strengthening operational resiliency and streamlining incident/change management processes."
      },
      {
        id: "id_2",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "What is the difference between Data Certification and Attestation policies when managing a CI?",
        options: [
          "Attestation can be scheduled, while Data Certification cannot be scheduled",
          "Attestation requires correcting specific attributes of a CI, while Data Certification tracks acknowledgement the CI still exists",
          "Attestation can be assigned to a Group or an individual, while Data Certification can only be assigned to an individual",
          "Attestation tracks acknowledgement the CI still exists, while Data Certification requires validating specific attributes"
        ],
        correct: [3],
        explanation: "Attestation confirms a CI still exists (acknowledgement), while Certification validates that specific attributes are correct."
      },
      {
        id: "id_3",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A Configuration Manager needs to leverage a policy type to automate the creation and assignment of tasks for validating CI data. Which policy type should be used?",
        options: [
          "Delete",
          "Retire",
          "Attestation",
          "Certification"
        ],
        correct: [3],
        explanation: "Certification policy automates task creation and assignment for validating specific CI data attributes."
      },
      {
        id: "id_4",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator has been tasked with gathering information for a presentation to leadership about Orphan CI and Stale CI metrics. Which scorecard provides this information on the CMDB Health Dashboard?",
        options: [
          "Completeness",
          "Compliance",
          "Correctness"
        ],
        correct: [2],
        explanation: "The Correctness scorecard provides information about both Orphan CIs and Stale CIs."
      },
      {
        id: "id_5",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Configuration Manager is planning the implementation of the CMDB. Which is the prescribed CSDM rollout order?",
        options: [
          "Architecture, Business, Technical, Governance",
          "Foundation, Crawl, Walk, Run, Fly",
          "Initiate, Plan, Execute, Deliver, Close",
          "Initial, Developing, Defined, Managed"
        ],
        correct: [1],
        explanation: "The prescribed CSDM rollout order is Foundation, Crawl, Walk, Run, Fly."
      },
      {
        id: "id_6",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB Administrator needs to import external data and update information from unauthorized sources while ensuring data goes through the IRE. What is the recommended method?",
        options: [
          "Import Sets and Transform Maps",
          "IntegrationHub ETL",
          "Table API (REST API or SOAP API)"
        ],
        correct: [0],
        explanation: "Import Sets and Transform Maps with IRE integration is the recommended method for importing external data while maintaining data integrity."
      },
      {
        id: "id_7",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Configuration Management requires an accurate inventory of devices to be reflected in the CMDB. Which are common use cases for using Agent Client Collector (ACC)? (Choose 2)",
        options: [
          "Servers in the data center",
          "Network devices in the DMZ",
          "Devices in secure environments",
          "Devices that intermittently connect to the network"
        ],
        correct: [2, 3],
        explanation: "ACC is ideal for devices in secure environments (where agentless discovery may not reach) and devices that intermittently connect to the network."
      },
      {
        id: "id_8",
        domain: "Govern – Health",
        type: "single",
        question: "When integrating data into the CMDB using import sets and transform maps, which type of script is added to ensure the data goes through IRE?",
        options: [
          "onStart",
          "onAfter",
          "onComplete",
          "onBefore"
        ],
        correct: [1],
        explanation: "The onAfter script in the transform map is used to ensure imported data goes through the IRE for proper identification and reconciliation."
      },
      {
        id: "id_9",
        domain: "Ingest – Discovery",
        type: "single",
        question: "The Apache Web Server Identification Rule uses Class, Configuration file, and Version as criterion attributes. An Apache Web Server CI was discovered yesterday via Service Mapping. Today the application was updated and discovery re-ran. What will happen?",
        options: [
          "A new Apache Web Server CI is created",
          "The existing Apache Web Server CI will be reconciled and its version will be updated",
          "The Apache Web Server CI will be reclassified as a Web Server CI"
        ],
        correct: [1],
        explanation: "Since the identification rule matches on Class, Configuration file, and Version, the existing CI will be found and reconciled with updated version information."
      },
      {
        id: "id_10",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A healthcare provider faces a critical incident affecting its patient management system. The provider needs to determine the users and services impacted to mitigate disruption effectively. Which CSDM-related data should they leverage?",
        options: [
          "Service Offerings by Department or Location",
          "Affected CI [task_ci] related list",
          "Incident history of similar CIs",
          "Application Service environment attribute"
        ],
        correct: [0],
        explanation: "Service Offerings by Department or Location help identify impacted users and services during critical incidents."
      },
      {
        id: "id_11",
        domain: "Insight – Reporting",
        type: "multiple",
        question: "A CMDB Administrator wants to run the 'Services Have Owners Identified' playbook to remediate from the Dashboard. Which remediation plays would be used? (Choose 2)",
        options: [
          "Fix Data",
          "Analyze Data",
          "Govern Data",
          "Report Data"
        ],
        correct: [0, 1],
        explanation: "Fix Data and Analyze Data are the remediation plays used in the 'Services Have Owners Identified' playbook."
      },
      {
        id: "id_12",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What ensures data volume in the CMDB is manageable?",
        options: [
          "Business Rules",
          "Archive Policies",
          "Scheduled Jobs"
        ],
        correct: [1],
        explanation: "Archive Policies help manage CMDB data volume by archiving CIs that meet specified criteria."
      },
      {
        id: "id_13",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A Platform Owner is collaborating with stakeholders in the manufacturing industry to align their CIs with production line monitoring systems to the appropriate CSDM domain. Which CSDM 5 domain does the Platform Owner use?",
        options: [
          "Service Consumption (Sell/Consume)",
          "Foundation",
          "Design and Planning (Design)",
          "Service Delivery (Manage Technical)",
          "Build and Integration (Build)"
        ],
        correct: [3],
        explanation: "Production line monitoring systems align with the Service Delivery (Manage Technical) domain in CSDM."
      },
      {
        id: "id_14",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A customer wants recently imported server records to be automatically reclassified into more specific CMDB classes by ServiceNow Discovery. During the discovery process, if existing Server [cmdb_ci_server] records are reclassified into Linux [cmdb_ci_linux_server] or Windows Server [cmdb_ci_win_server] classes, which reclassification operation occurred?",
        options: [
          "Class Switch",
          "Class Upgrade",
          "Class Downgrade"
        ],
        correct: [0],
        explanation: "When a CI is moved from a parent class to a more specific child class through discovery, it's called a Class Switch."
      },
      {
        id: "id_15",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A development team is working on a project and an application will be deployed to many servers. There will be security checks because the application will be holding customer personal data (PII and PCI). Where in the CSDM does the development team look to store the information that will be used to satisfy the auditor?",
        options: [
          "Technology Management Service Offerings and Dynamic CI Groups",
          "Customer Service Offerings and Databases",
          "Business Applications and Information Objects"
        ],
        correct: [2],
        explanation: "Business Applications and Information Objects is where PII/PCI data classification is tracked to satisfy auditors in the CSDM framework."
      },
      {
        id: "id_16",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "CMDB class owners are receiving tasks under the 'My Work' tab in the CMDB Workspace. Which CMDB management tool is generating these tasks?",
        options: [
          "CMDB Data Manager",
          "CMDB Health Dashboard",
          "De-duplication templates"
        ],
        correct: [0],
        explanation: "CMDB Data Manager generates tasks (from certification, attestation, and other policies) that appear under 'My Work' in the CMDB Workspace."
      },
      {
        id: "id_17",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A Data Center Manager is working with the CMDB CI Class Manager. The company has multiple Application Servers that host one or more applications. Which describes the relationship between Application Server and Application?",
        options: [
          "Many-to-one",
          "One-to-one",
          "Many-to-many",
          "One-to-many"
        ],
        correct: [2],
        explanation: "Application Servers can host multiple applications, and applications can run on multiple servers, making it a many-to-many relationship."
      },
      {
        id: "id_18",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "The Configuration Manager is preparing the justification to utilize the CMDB Data Foundations Dashboard. Which benefits align with the usage? (Choose 2)",
        options: [
          "It helps detect and eliminate duplicate records in the CMDB",
          "It enables monitoring and tracking of CMDB health over time",
          "It automates the approval process for change management",
          "It provides actionable insights to improve data quality and completeness"
        ],
        correct: [1, 3],
        explanation: "The CMDB Data Foundations Dashboard enables monitoring/tracking of CMDB health and provides actionable insights for data quality improvement."
      },
      {
        id: "id_19",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CMDB Administrator wants to improve data quality related to the CSDM. Which action should the Administrator take to meet this goal?",
        options: [
          "Start the ServiceNow Health Scan",
          "Use the CSDM Data Foundations Dashboard",
          "Use the default configured CMDB Health Dashboard"
        ],
        correct: [1],
        explanation: "The CSDM Data Foundations Dashboard specifically provides guidance and metrics for improving CSDM-related data quality."
      },
      {
        id: "id_20",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator wants to remove all Linux Servers in the organization that have not been updated in 90 days. Which recommended action does the Administrator take in Data Manager?",
        options: [
          "Create a business rule",
          "Create a scheduled job",
          "Create an archive policy"
        ],
        correct: [2],
        explanation: "An archive policy in Data Manager is the recommended approach for removing stale CIs that haven't been updated within a specified period."
      },
      {
        id: "id_21",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "A Change Manager wants to gain value from CSDM. How will the Change Management process benefit from CSDM? (Choose 2)",
        options: [
          "Determine the root cause of the change issue",
          "Route the change dynamically",
          "Understand the impact of the change on services",
          "Identify blackout windows for the change"
        ],
        correct: [1, 2],
        explanation: "CSDM benefits Change Management by enabling dynamic routing of changes and understanding service impact."
      },
      {
        id: "id_22",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A CMDB Administrator wants to understand the benefits of CMDB supporting Incident Management. Which product offers detailed operational-level data on business services and underlying infrastructure to improve incident resolution?",
        options: [
          "Discovery",
          "Hardware Asset Management",
          "Risk Management",
          "Service Portfolio Management"
        ],
        correct: [0],
        explanation: "Discovery provides detailed operational-level data on business services and infrastructure that improves incident resolution."
      }
    ]
  },
  "youtube-dumps": {
    name: "YouTube Dumps (30 Questions)",
    questions: [
      {
        id: "yt_1",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB CI class owner responsible for the Windows servers needs to manage the Windows Server class. Which CI Class Manager feature will help the CI class owner streamline this task?",
        options: [
          "CI favorites",
          "Pinned classes",
          "Search CI classes"
        ],
        correct: [0],
        explanation: "CI favorites allow CI Class Owners to quickly access the classes they manage frequently."
      },
      {
        id: "yt_2",
        domain: "CI Classes & Tables",
        type: "single",
        question: "A CMDB administrator is working in the CI Class Manager on the Basic Info tab. How can the class be set as a Principal Class?",
        options: [
          "Select Yes from the Principal Class choice list",
          "Check the Principal Class checkbox",
          "Click the Principal Class UI action button"
        ],
        correct: [0],
        explanation: "On the Basic Info tab, you select 'Yes' from the Principal Class choice list to designate a class as Principal."
      },
      {
        id: "yt_3",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB administrator is using the Duplicate CI Remediator to address a de-duplication task. On the first tab of the wizard, the Main CI is selected. Which attributes are used to identify the Main CI?",
        options: [
          "Least related items",
          "Most related items",
          "Newest created",
          "Oldest created"
        ],
        correct: [1],
        explanation: "The Main CI in the Duplicate CI Remediator is identified by having the Most related items."
      },
      {
        id: "yt_4",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB administrator has installed a Service Graph Connector (SGC) and then made customizations to the mappings. Which is a consequence of this action?",
        options: [
          "The customized mappings are not supported by ServiceNow and the customer is responsible for supporting their own customized SGC",
          "Fields populated by customization will have a special tag associated with them in the CMDB",
          "The customization will prevent the SGC from executing without an approval record attached to the affected mapping record"
        ],
        correct: [0],
        explanation: "Customizing SGC mappings means ServiceNow no longer supports those customizations; the customer becomes responsible."
      },
      {
        id: "yt_5",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A Configuration Manager needs to enable a CMDB Data Manager policy to remove records from a CI class while retaining the ability to restore them within a specified period. Which policy type should the Configuration Manager create?",
        options: [
          "Archive",
          "Retire",
          "Certification",
          "Delete"
        ],
        correct: [0],
        explanation: "Archive policies remove records but retain the ability to restore them within a specified period."
      },
      {
        id: "yt_6",
        domain: "Insight – Reporting",
        type: "single",
        question: "A CMDB administrator wants to start utilizing the CMDB Health Dashboard and its KPIs. What does the administrator do to start using the dashboard?",
        options: [
          "Nothing, the dashboard is activated by default",
          "Activate the dashboard scheduled jobs",
          "Download the dashboard from the ServiceNow Store",
          "Activate the dashboard system property"
        ],
        correct: [1],
        explanation: "The administrator needs to activate the dashboard scheduled jobs to begin using the CMDB Health Dashboard."
      },
      {
        id: "yt_7",
        domain: "Govern – Dashboards",
        type: "single",
        question: "The CMDB administrator group seeks to filter specific CI classes that display on the CMDB Health Dashboard, excluding items not ready for management. Which feature can the group utilize?",
        options: [
          "Data Refresh Rules",
          "Identification Rules",
          "Reconciliation Rules",
          "Health Inclusion Rules"
        ],
        correct: [3],
        explanation: "Health Inclusion Rules filter which CI classes are displayed on the CMDB Health Dashboard."
      },
      {
        id: "yt_8",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB administrator needs the fastest time-to-value solution for ingesting Windows computer data from SCCM. Which management tool accomplishes this?",
        options: [
          "IntegrationHub ETL connection to SCCM using RTE",
          "Import set using JDBC data source connection to SCCM with transform maps",
          "SCCM Usage Metering Spoke",
          "SCCM Service Graph Connector"
        ],
        correct: [3],
        explanation: "The SCCM Service Graph Connector provides the fastest time-to-value for importing SCCM data into the CMDB."
      },
      {
        id: "yt_9",
        domain: "Govern – Health",
        type: "single",
        question: "A CMDB administrator needs to prevent duplicate CI creation from import sets that load data from vendor shipment files. How can the administrator do this?",
        options: [
          "Use the CMDBTransformUtil API in the transform script",
          "Create comparison rules in the IRE",
          "Set the system property to utilize the IRE within transform maps",
          "Set the coalesce on two mappings within the transform map"
        ],
        correct: [2],
        explanation: "Setting the system property to utilize the IRE within transform maps ensures proper identification and prevents duplicates."
      },
      {
        id: "yt_10",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A Configuration Manager working in the CMDB Workspace wants to see how CIs are connected to each other. Which tool can be used?",
        options: [
          "Business Service Map",
          "Unified Map",
          "Relationship Map"
        ],
        correct: [1],
        explanation: "The Unified Map in the CMDB Workspace shows how CIs are connected to each other with dependency visualization."
      },
      {
        id: "yt_11",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A Configuration Manager needs to ingest third-party CIs into the CMDB. Which method minimizes the risk of technical debt?",
        options: [
          "Vendor-provided integration",
          "Import Sets and Transform Maps",
          "Table API",
          "Service Graph Connector"
        ],
        correct: [3],
        explanation: "Service Graph Connectors minimize technical debt by providing supported, standardized integrations."
      },
      {
        id: "yt_12",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which shows the most complete list of policy types provided by CMDB Data Manager?",
        options: [
          "Delete, Attestation, Retire, and Certification",
          "Attestation, Retire, and Certification",
          "Retire, Archive, Attestation, Certification, and Delete",
          "Archive and Delete"
        ],
        correct: [2],
        explanation: "The complete list is: Retire, Archive, Attestation, Certification, and Delete."
      },
      {
        id: "yt_13",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB CI class owner has been asked to change the icon for the UNIX Server class. Which CI Class Manager tab can the owner use?",
        options: [
          "Suggested Relationships",
          "Basic Info",
          "CI List",
          "Attributes"
        ],
        correct: [1],
        explanation: "Class icons are managed on the Basic Info tab of CI Class Manager."
      },
      {
        id: "yt_14",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "A CMDB team has noticed some hardware CIs are missing serial number information. They need a structured approach to identify and address these gaps. Which accomplishes this?",
        options: [
          "CMDB Data Foundation Playbook",
          "Service Graph Connectors",
          "CI Class Manager"
        ],
        correct: [0],
        explanation: "CMDB Data Foundation Playbooks provide structured guidance for identifying and addressing data gaps."
      },
      {
        id: "yt_15",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB administrator wants to leverage dynamic reconciliation rules. Which feature must be enabled?",
        options: [
          "CMDB 360/Multisource CMDB",
          "CMDB Data Manager",
          "CMDB Workspace",
          "Reconciliation Rules"
        ],
        correct: [0],
        explanation: "CMDB 360/Multisource CMDB must be enabled to use dynamic reconciliation rules."
      },
      {
        id: "yt_16",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Where does a user with the appropriate roles review and manage the generated tasks after configuring CMDB Data Manager policies?",
        options: [
          "CMDB Health Dashboard > Audit tab",
          "CMDB Workspace > Management tab",
          "CMDB Workspace > My Work tab",
          "CMDB Health Dashboard > Duplicate CIs tab"
        ],
        correct: [2],
        explanation: "Generated tasks from CMDB Data Manager policies are managed in the CMDB Workspace > My Work tab."
      },
      {
        id: "yt_17",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Configuration Manager intends to implement CMDB Data Manager delete and archive policies for all server records in the New York datacenter. In which lifecycle state would servers be affected by these new policies?",
        options: [
          "End of Life - Retired",
          "In any lifecycle state",
          "Missing - Stolen",
          "Inventory - Available"
        ],
        correct: [1],
        explanation: "Delete and archive policies can affect servers in any lifecycle state when configured for all server records."
      },
      {
        id: "yt_18",
        domain: "CSDM – Relationships",
        type: "single",
        question: "How does a CMDB Administrator use the ServiceNow platform to ensure the data quality associated with CIs in the CMDB?",
        options: [
          "Data Quality Business Rule",
          "Data Quality Scheduled Job",
          "CMDB Workspace",
          "CMDB Audit Business Rule"
        ],
        correct: [3],
        explanation: "CMDB Audit Business Rules help ensure data quality by enforcing rules when CI data is modified."
      },
      {
        id: "yt_19",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Administrator is implementing Vulnerability Response or Security Incident Response and needs enough context for customers to estimate risk and set task priorities. Which playbook from the CSDM Data Foundations Dashboard helps?",
        options: [
          "Application services with business application relationships",
          "Named product models without product owners",
          "Locations without a parent location",
          "Percentage of custom status values for CI lifecycle stages"
        ],
        correct: [0],
        explanation: "The 'Application services with business application relationships' playbook provides the context needed for risk estimation."
      },
      {
        id: "yt_20",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "When integrating data into the CMDB using Import Sets and Transform Maps, which type of script is added to ensure the data is processed through the IRE?",
        options: [
          "onComplete",
          "onBefore",
          "onStart",
          "onAfter"
        ],
        correct: [3],
        explanation: "An onAfter script in the Transform Map is used to ensure imported data goes through the IRE."
      },
      {
        id: "yt_21",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator has been tasked with gathering information for a presentation to leadership and needs duplicate CI, orphan CI, and stale CI metrics. Which scorecard provides this?",
        options: [
          "Compliance",
          "Correctness",
          "Completeness"
        ],
        correct: [1],
        explanation: "The Correctness scorecard provides metrics on duplicate CIs, orphan CIs, and stale CIs."
      },
      {
        id: "yt_22",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator wants only the CIs of Principal Classes to appear in CI reference fields, for example from an Incident form. Where does the Administrator designate Principal Classes?",
        options: [
          "CMDB Workspace",
          "CI Class Manager",
          "CMDB Data Manager",
          "System Properties"
        ],
        correct: [1],
        explanation: "Principal Classes are designated in CI Class Manager on the Basic Info tab."
      },
      {
        id: "yt_23",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator would like to minimize stale CIs in the CMDB. Which CMDB Health Dashboard scorecard displays this information?",
        options: [
          "Compliance",
          "Completeness",
          "Correctness"
        ],
        correct: [2],
        explanation: "The Correctness scorecard includes the Staleness metric for identifying stale CIs."
      },
      {
        id: "yt_24",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A Configuration Manager wants to use the Unified Map. Where would it be accessed?",
        options: [
          "CMDB Workspace",
          "CI Class Manager",
          "CMDB Data Manager"
        ],
        correct: [0],
        explanation: "The Unified Map is accessed through the CMDB Workspace."
      },
      {
        id: "yt_25",
        domain: "CI Classes & Tables",
        type: "single",
        question: "A CMDB Administrator needs to identify which attributes have been created specifically for the Windows Server class. Which tab in the Attributes section is used?",
        options: [
          "Child",
          "Added",
          "Derived",
          "All"
        ],
        correct: [1],
        explanation: "The 'Added' tab shows attributes that were specifically created for a particular class (not inherited)."
      },
      {
        id: "yt_26",
        domain: "Insight – Reporting",
        type: "single",
        question: "A CMDB Administrator has installed a Service Graph Connector and customized a Script Transform. What will happen on subsequent upgrades if the default definition of the Script Transform is updated?",
        options: [
          "A skip change is created and no change is made to the Script Transform definition",
          "The upgrade stops and reports an error",
          "The Service Graph Connector upgrade refuses to start"
        ],
        correct: [0],
        explanation: "When SGC mappings are customized, a skip change is created during upgrades to preserve custom definitions."
      },
      {
        id: "yt_27",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "The CMDB Configuration Manager is using CI Class Manager to manage group ownership of CI classes and needs to leverage that ownership in a CMDB Data Manager policy. Which group reference field should be set?",
        options: [
          "Change group",
          "Approval group",
          "Support group",
          "Managed by group"
        ],
        correct: [3],
        explanation: "The 'Managed by group' field is the recommended group reference for aligning CI Class Manager ownership with Data Manager policies."
      },
      {
        id: "yt_28",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A new custom class is needed to reflect a new application being managed in the CMDB. Which roles are minimally needed to add this custom CI class?",
        options: [
          "data_classification_admin and personalize_dictionary",
          "sn_cmdb_admin and personalize_dictionary",
          "cmdb_inst_admin and personalize_form",
          "itil_admin and personalize_form"
        ],
        correct: [1],
        explanation: "The sn_cmdb_admin and personalize_dictionary roles are minimum required to create new CI classes."
      },
      {
        id: "yt_29",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which type of CMDB Data Manager policy creates tasks that allow the assigned individual to update fields on the CI record?",
        options: [
          "Attestation",
          "Compliance",
          "Certification",
          "Audit"
        ],
        correct: [2],
        explanation: "Certification policies create tasks allowing assigned individuals to update and validate specific CI fields."
      },
      {
        id: "yt_30",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What ensures data volume in the CMDB is manageable?",
        options: [
          "Scheduled jobs",
          "Business rules",
          "Archive policies"
        ],
        correct: [2],
        explanation: "Archive policies ensure CMDB data volume stays manageable by archiving CIs meeting specified criteria."
      }
    ]
  },
  "chatgpt": {
    name: "ChatGPT Practice (110 Questions)",
    questions: [
      {
        id: "cg_1",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "ServiceNow Discovery is also known as which of the following? Select three answers.",
        options: [
          "Horizontal discovery",
          "Agentless discovery",
          "Cloud-native discovery",
          "IP-based discovery"
        ],
        correct: [0, 1, 3],
        explanation: "ServiceNow Discovery is known as Horizontal discovery, Agentless discovery, and IP-based discovery."
      },
      {
        id: "cg_2",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What does ServiceNow Discovery primarily do?",
        options: [
          "Scans IT infrastructure on a scheduled basis",
          "Creates new user accounts",
          "Deletes CIs that are outdated",
          "Replaces the need for the CMDB"
        ],
        correct: [0],
        explanation: "ServiceNow Discovery primarily scans IT infrastructure on a scheduled basis to populate the CMDB."
      },
      {
        id: "cg_3",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "What type of data is ServiceNow Discovery responsible for collecting? Select three answers.",
        options: [
          "Hardware details",
          "Installed software",
          "CI support group",
          "Network interface details"
        ],
        correct: [0, 1, 3],
        explanation: "Discovery collects hardware details, installed software, and network interface details. Support group is non-discoverable."
      },
      {
        id: "cg_4",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which tool provides real-time endpoint discovery instead of scheduled scans?",
        options: [
          "MID Server",
          "Service Mapping",
          "Agent Client Collector (ACC)",
          "IntegrationHub ETL"
        ],
        correct: [2],
        explanation: "Agent Client Collector (ACC) provides real-time endpoint discovery using a lightweight agent."
      },
      {
        id: "cg_5",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which phase of discovery identifies live IP-enabled devices?",
        options: [
          "Classification",
          "Scan phase",
          "Identification",
          "Exploration"
        ],
        correct: [1],
        explanation: "The Scan phase identifies live IP-enabled devices on the network."
      },
      {
        id: "cg_6",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "The classification phase is responsible for:",
        options: [
          "Determining device type (server, switch, printer)",
          "Verifying non-discoverable fields",
          "Running IRE reconciliation",
          "Updating lifecycle status"
        ],
        correct: [0],
        explanation: "Classification determines the device type such as server, switch, or printer."
      },
      {
        id: "cg_7",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "The identification phase ensures (select two):",
        options: [
          "Unique identification of the CI",
          "Matching CI to existing CMDB record",
          "Creation of MID Server credentials",
          "Updating discovery ranges"
        ],
        correct: [0, 1],
        explanation: "Identification ensures unique CI identification and matching to existing CMDB records."
      },
      {
        id: "cg_8",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "The exploration phase is used to collect (select three):",
        options: [
          "Hardware configuration",
          "Running processes",
          "Installed software",
          "Support group owners"
        ],
        correct: [0, 1, 2],
        explanation: "Exploration collects hardware configuration, running processes, and installed software."
      },
      {
        id: "cg_9",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Which technologies does the MID Server use for agentless discovery? Select three answers.",
        options: [
          "WMI",
          "SSH",
          "SNMP",
          "HTTPS scraping"
        ],
        correct: [0, 1, 2],
        explanation: "MID Server uses WMI (Windows), SSH (Linux/Unix), and SNMP (network devices) for agentless discovery."
      },
      {
        id: "cg_10",
        domain: "Ingest – Discovery",
        type: "single",
        question: "MID Server's core purpose is to:",
        options: [
          "Allow ServiceNow to access internal networks securely",
          "Perform real-time alerting",
          "Store CI records",
          "Trigger change requests"
        ],
        correct: [0],
        explanation: "The MID Server allows ServiceNow's cloud platform to securely access internal customer networks."
      },
      {
        id: "cg_11",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which statement about discovery schedules is true?",
        options: [
          "They define IP scopes and MID Servers",
          "They run automatically every 5 minutes",
          "They are replaced by Service Mapping",
          "They require no configuration"
        ],
        correct: [0],
        explanation: "Discovery schedules define IP scopes and which MID Servers to use for scanning."
      },
      {
        id: "cg_12",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "Types of discovery include (select three):",
        options: [
          "Network discovery",
          "CI discovery",
          "Serverless discovery",
          "Hardware lifecycle discovery"
        ],
        correct: [0, 1, 2],
        explanation: "The types are Network discovery, CI discovery, and Serverless discovery."
      },
      {
        id: "cg_13",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Network discovery is used when:",
        options: [
          "You need to find internal IP networks",
          "You want real-time updates",
          "CMDB sync is required",
          "CI classes need manual reclassification"
        ],
        correct: [0],
        explanation: "Network discovery is used to find internal IP networks and network topology."
      },
      {
        id: "cg_14",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Cloud discovery is designed to detect:",
        options: [
          "Local routers",
          "PeopleSoft databases",
          "AWS and Azure resources",
          "On-premise printers"
        ],
        correct: [2],
        explanation: "Cloud discovery is designed to detect cloud resources in platforms like AWS and Azure."
      },
      {
        id: "cg_15",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Serverless discovery relies on:",
        options: [
          "IP networks only",
          "Patterns to explore CIs on a host",
          "Discovery probes exclusively",
          "IRE rules"
        ],
        correct: [1],
        explanation: "Serverless discovery uses patterns to explore and discover CIs on a host without IP-based scanning."
      },
      {
        id: "cg_16",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Why limit discovery data during early implementation? Select three answers.",
        options: [
          "Prevent data overload",
          "Improve troubleshooting",
          "Increase accuracy",
          "Reduce licensing cost"
        ],
        correct: [0, 1, 2],
        explanation: "Limiting discovery scope during early implementation prevents data overload, improves troubleshooting, and increases accuracy."
      },
      {
        id: "cg_17",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is the recommended maximum subnet size for discovery schedules?",
        options: [
          "/8",
          "/16",
          "/20",
          "/32"
        ],
        correct: [1],
        explanation: "A /16 subnet size is the recommended maximum for discovery schedules to maintain performance."
      },
      {
        id: "cg_18",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Discovery ranges help administrators (select two):",
        options: [
          "Include or exclude IP ranges",
          "Automatically classify servers",
          "Reduce broadcast-related errors",
          "Generate support group assignments"
        ],
        correct: [0, 2],
        explanation: "Discovery ranges let admins include/exclude IP ranges and reduce broadcast-related errors."
      },
      {
        id: "cg_19",
        domain: "Ingest – Discovery",
        type: "single",
        question: "The Discovery Configuration console allows admins to:",
        options: [
          "Enable/disable probes and classifiers",
          "Modify CMDB table schema",
          "Create new discovery ranges automatically",
          "Update IRE identification rules"
        ],
        correct: [0],
        explanation: "The Discovery Configuration console allows enabling/disabling probes and classifiers."
      },
      {
        id: "cg_20",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Discoverable data includes (select three):",
        options: [
          "CPU and memory",
          "Operating system",
          "MAC address",
          "Change group"
        ],
        correct: [0, 1, 2],
        explanation: "CPU/memory, operating system, and MAC address are all discoverable by ServiceNow Discovery."
      },
      {
        id: "cg_21",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Non-discoverable data includes (select three):",
        options: [
          "Support group",
          "Owned by",
          "Location",
          "Operating system"
        ],
        correct: [0, 1, 2],
        explanation: "Support group, Owned by, and Location are non-discoverable data that must be maintained manually."
      },
      {
        id: "cg_22",
        domain: "Ingest – Discovery",
        type: "single",
        question: "When a previously non-discovered CI is discovered, its discovery source updates to:",
        options: [
          "Manual entry",
          "Asset management",
          "Discovery source",
          "CMDB source"
        ],
        correct: [2],
        explanation: "When a CI is discovered, its discovery source field updates to reflect the discovery source."
      },
      {
        id: "cg_23",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Which ingestion method requires a paid ITOM Visibility license? Select two answers.",
        options: [
          "Discovery",
          "Service Mapping",
          "Imports",
          "IntegrationHub ETL"
        ],
        correct: [0, 1],
        explanation: "Discovery and Service Mapping both require a paid ITOM Visibility license."
      },
      {
        id: "cg_24",
        domain: "Ingest – Discovery",
        type: "single",
        question: "ACC requires:",
        options: [
          "A MID Server installation",
          "A lightweight agent installed on endpoint",
          "Scheduled discovery only",
          "PowerShell only"
        ],
        correct: [1],
        explanation: "Agent Client Collector requires a lightweight agent to be installed on the endpoint device."
      },
      {
        id: "cg_25",
        domain: "Govern – Health",
        type: "multiple",
        question: "Service Graph Connectors help organizations (select two):",
        options: [
          "Import third-party data",
          "Reconcile duplicate users",
          "Normalize CI data",
          "Create CMDB groups"
        ],
        correct: [0, 2],
        explanation: "Service Graph Connectors help import third-party data and normalize CI data into the CMDB."
      },
      {
        id: "cg_26",
        domain: "Ingest – Other Tools",
        type: "multiple",
        question: "IntegrationHub ETL supports (select three):",
        options: [
          "Data transformation",
          "Identification using IRE",
          "Importing external data sources",
          "Hardware scanning"
        ],
        correct: [0, 1, 2],
        explanation: "IntegrationHub ETL supports data transformation, IRE identification, and importing external data sources."
      },
      {
        id: "cg_27",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which ingestion method does not use IRE by default?",
        options: [
          "ACC",
          "Service Mapping",
          "Imports and Transform Maps",
          "Discovery"
        ],
        correct: [2],
        explanation: "Import Sets and Transform Maps do not use IRE by default; they need to be configured to do so."
      },
      {
        id: "cg_28",
        domain: "Ingest – Discovery",
        type: "single",
        question: "When using Transform Maps to force IRE processing, admins must:",
        options: [
          "Disable coalesce",
          "Use CMDBTransformUtil API in a script",
          "Modify dictionary entries",
          "Add a new probe"
        ],
        correct: [1],
        explanation: "Admins use the CMDBTransformUtil API in an onAfter script to force IRE processing in transform maps."
      },
      {
        id: "cg_29",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Dynamic reconciliation rules leverage:",
        options: [
          "Multisource CMDB",
          "Support group data",
          "MID Server logs",
          "Role-based access"
        ],
        correct: [0],
        explanation: "Dynamic reconciliation rules leverage the Multisource CMDB (CMDB 360) feature."
      },
      {
        id: "cg_30",
        domain: "Govern – Health",
        type: "multiple",
        question: "Which dynamic reconciliation advantage is correct? Select two answers.",
        options: [
          "Leverages multisource data",
          "Uses data-driven criteria (largest, most reported)",
          "Replaces static reconciliation",
          "Static and dynamic rules can coexist"
        ],
        correct: [0, 1],
        explanation: "Dynamic reconciliation leverages multisource data and uses data-driven criteria like largest or most reported values."
      },
      {
        id: "cg_31",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which ServiceNow capability builds an application-centric view of infrastructure and its dependencies?",
        options: [
          "Discovery",
          "Service Mapping",
          "IntegrationHub ETL",
          "CMDB Data Manager"
        ],
        correct: [1],
        explanation: "Service Mapping builds application-centric views of infrastructure and their dependencies."
      },
      {
        id: "cg_32",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which Service Mapping pattern type is recommended for traditional on-premise, multi-tier applications where you know the entry point?",
        options: [
          "Tag-based patterns",
          "Top-down patterns",
          "Horizontal patterns",
          "CMDB patterns"
        ],
        correct: [1],
        explanation: "Top-down patterns are recommended for traditional on-premise applications where you know the entry point."
      },
      {
        id: "cg_33",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which Service Mapping pattern type is used when cloud tags provide the starting point for mapping?",
        options: [
          "Tag-based patterns",
          "Top-down patterns",
          "Horizontal patterns",
          "Custom ACL patterns"
        ],
        correct: [0],
        explanation: "Tag-based patterns use cloud tags as the starting point for service mapping."
      },
      {
        id: "cg_34",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "What is the primary outcome of Service Mapping?",
        options: [
          "Creating user accounts",
          "Building service maps of application services",
          "Automating change approvals",
          "Enforcing CMDB ACLs"
        ],
        correct: [1],
        explanation: "Service Mapping's primary outcome is building service maps of application services."
      },
      {
        id: "cg_35",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which ServiceNow product focuses on importing and normalizing complex external data sources at scale?",
        options: [
          "Agent Client Collector",
          "Service Graph Connectors",
          "CMDB Data Manager",
          "IntegrationHub ETL"
        ],
        correct: [3],
        explanation: "IntegrationHub ETL focuses on importing and normalizing complex external data sources at scale."
      },
      {
        id: "cg_36",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "IntegrationHub ETL provides which capabilities? Select three answers.",
        options: [
          "Extracting data from external sources",
          "Transforming and normalizing data",
          "Loading data through IRE into CMDB",
          "Running top-down patterns"
        ],
        correct: [0, 1, 2],
        explanation: "IntegrationHub ETL extracts, transforms/normalizes, and loads data through IRE into the CMDB."
      },
      {
        id: "cg_37",
        domain: "Ingest – Other Tools",
        type: "multiple",
        question: "Which of the following are recommended IntegrationHub ETL use cases? Select two answers.",
        options: [
          "Migrating data from legacy CMDBs",
          "Loading SBOM data",
          "Real-time endpoint monitoring",
          "Approving change requests"
        ],
        correct: [0, 1],
        explanation: "Migrating from legacy CMDBs and loading SBOM data are recommended IntegrationHub ETL use cases."
      },
      {
        id: "cg_38",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Which statement about Service Graph Connectors (SGCs) is true?",
        options: [
          "They require no configuration",
          "They provide prescriptive mappings and best practices for specific third-party tools",
          "They never use IRE",
          "They are intended only for HR data"
        ],
        correct: [1],
        explanation: "SGCs provide prescriptive mappings and best practices for integrating specific third-party tools."
      },
      {
        id: "cg_39",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "What happens if you customize a Service Graph Connector's mapping and the connector is upgraded later?",
        options: [
          "Your customization is automatically overwritten",
          "A skip change is created and your custom mapping is preserved",
          "The connector stops working",
          "The connector must be reinstalled"
        ],
        correct: [1],
        explanation: "A skip change is created during upgrades to preserve custom SGC mappings."
      },
      {
        id: "cg_40",
        domain: "Ingest – Other Tools",
        type: "single",
        question: "Which two technologies are typical integration targets for Service Graph Connectors?",
        options: [
          "Monitoring and observability tools",
          "Collaboration platforms only",
          "Payroll systems only",
          "Email gateways only"
        ],
        correct: [0],
        explanation: "Monitoring and observability tools (and similar IT infrastructure tools) are typical SGC integration targets."
      },
      {
        id: "cg_41",
        domain: "Govern – Health",
        type: "multiple",
        question: "Which ingestion methods can use IRE for identification and reconciliation? Select three answers.",
        options: [
          "Discovery",
          "Service Mapping",
          "IntegrationHub ETL",
          "Manual form entry"
        ],
        correct: [0, 1, 2],
        explanation: "Discovery, Service Mapping, and IntegrationHub ETL all use IRE for identification and reconciliation."
      },
      {
        id: "cg_42",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which ingestion method historically did not use IRE by default but can be configured to do so?",
        options: [
          "Discovery",
          "Service Mapping",
          "Import Sets and Transform Maps",
          "ACC"
        ],
        correct: [2],
        explanation: "Import Sets and Transform Maps historically didn't use IRE by default but can be configured to do so."
      },
      {
        id: "cg_43",
        domain: "Govern – Health",
        type: "single",
        question: "To have Transform Map imports invoke IRE, what is the recommended approach?",
        options: [
          "Use coalesce on sys_id only",
          "Use CMDBTransformUtil or onAfter Transform script to call IRE",
          "Disable dynamic reconciliation rules",
          "Run Discovery afterwards"
        ],
        correct: [1],
        explanation: "Using CMDBTransformUtil API or an onAfter Transform script is the recommended approach to invoke IRE."
      },
      {
        id: "cg_44",
        domain: "Govern – Health",
        type: "single",
        question: "Which is a key reason to enable dynamic reconciliation rules?",
        options: [
          "Allow multiple sources to contribute to the same attribute based on defined precedence",
          "Disable all static reconciliation rules",
          "Ignore CMDB Health scores",
          "Delete duplicate CIs automatically"
        ],
        correct: [0],
        explanation: "Dynamic reconciliation allows multiple sources to contribute to the same attribute based on defined precedence."
      },
      {
        id: "cg_45",
        domain: "Govern – Health",
        type: "multiple",
        question: "Dynamic reconciliation rules can use which merge strategies? Select two answers.",
        options: [
          "Most reported",
          "Least critical",
          "Largest numeric",
          "Alphabetically earliest"
        ],
        correct: [0, 2],
        explanation: "Dynamic reconciliation can use 'most reported' and 'largest numeric' merge strategies."
      },
      {
        id: "cg_46",
        domain: "Ingest – Discovery",
        type: "single",
        question: "In a Multisource CMDB, different discovery sources contributing to the same attribute are tracked as:",
        options: [
          "ACL entries",
          "Source records per attribute",
          "User preferences",
          "Change tasks"
        ],
        correct: [1],
        explanation: "In Multisource CMDB, each source's contribution is tracked as source records per attribute."
      },
      {
        id: "cg_47",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which combination best allows you to understand 'who wrote what' to a CI attribute?",
        options: [
          "Multisource CMDB + dynamic reconciliation",
          "Imports + business rules",
          "CMDB Health + dashboards",
          "Service Mapping + Unified Map"
        ],
        correct: [0],
        explanation: "Multisource CMDB with dynamic reconciliation tracks which source contributed each attribute value."
      },
      {
        id: "cg_48",
        domain: "Govern – Health",
        type: "multiple",
        question: "Why is it important to plan ingestion strategy early in a CMDB program? Select two answers.",
        options: [
          "To minimize technical debt",
          "To avoid duplicate and conflicting CI data",
          "To prevent all manual updates",
          "To remove the need for governance"
        ],
        correct: [0, 1],
        explanation: "Early planning minimizes technical debt and avoids duplicate/conflicting CI data."
      },
      {
        id: "cg_49",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "Which tools are primarily associated with the Ingest pillar of the Data Foundations? Select three answers.",
        options: [
          "Discovery",
          "Service Mapping",
          "IntegrationHub ETL / Service Graph",
          "CMDB Health Dashboard"
        ],
        correct: [0, 1, 2],
        explanation: "Discovery, Service Mapping, and IntegrationHub ETL/Service Graph are the main Ingest pillar tools."
      },
      {
        id: "cg_50",
        domain: "Govern – Health",
        type: "single",
        question: "Which combination best supports high-quality ingestion into a governed CMDB?",
        options: [
          "Discovery + Service Mapping + IntegrationHub ETL + IRE + dynamic reconciliation",
          "Imports only",
          "Manual creation only",
          "Discovery without IRE"
        ],
        correct: [0],
        explanation: "The best combination is Discovery + Service Mapping + IntegrationHub ETL + IRE + dynamic reconciliation."
      },
      {
        id: "cg_51",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "Which pillars are supported by CMDB Workspace? Select three answers.",
        options: [
          "Ingestion",
          "Governance",
          "Insight",
          "Retirement"
        ],
        correct: [0, 1, 2],
        explanation: "CMDB Workspace supports the Ingestion, Governance, and Insight pillars."
      },
      {
        id: "cg_52",
        domain: "Govern – Health",
        type: "single",
        question: "What is the main benefit of CMDB Workspace?",
        options: [
          "Only used for governance tasks",
          "Provides a single pane of glass for CI management",
          "Requires a paid license",
          "Only displays dashboards"
        ],
        correct: [1],
        explanation: "CMDB Workspace provides a single pane of glass for comprehensive CI management."
      },
      {
        id: "cg_53",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "ServiceNow Discovery is also known as (select two):",
        options: [
          "Horizontal discovery",
          "Top-down discovery",
          "Agent-based discovery",
          "Agentless discovery"
        ],
        correct: [0, 3],
        explanation: "ServiceNow Discovery is known as Horizontal discovery and Agentless discovery."
      },
      {
        id: "cg_54",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "Which tools require a paid license? Select three answers.",
        options: [
          "ServiceNow Discovery",
          "CMDB Health Dashboard",
          "Service Mapping",
          "Intelligent Search",
          "Agent Client Collector"
        ],
        correct: [0, 2, 4],
        explanation: "Discovery, Service Mapping, and Agent Client Collector require paid ITOM licenses."
      },
      {
        id: "cg_55",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which tool collects software utilization data?",
        options: [
          "ServiceNow Discovery",
          "Service Mapping",
          "Agent Client Collector",
          "IntegrationHub ETL"
        ],
        correct: [2],
        explanation: "Agent Client Collector (ACC) collects software utilization data from endpoints."
      },
      {
        id: "cg_56",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which is the oldest data import method in ServiceNow?",
        options: [
          "Service Graph Connectors",
          "Import Sets and Transform Maps",
          "ACL",
          "Discovery"
        ],
        correct: [1],
        explanation: "Import Sets and Transform Maps is the oldest data import method in ServiceNow."
      },
      {
        id: "cg_57",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What risk occurs when using Import Sets without IRE?",
        options: [
          "Data loss",
          "Incorrect class mapping",
          "Missing relationships",
          "Duplicate CI records"
        ],
        correct: [3],
        explanation: "Without IRE, Import Sets can create duplicate CI records since there's no identification matching."
      },
      {
        id: "cg_58",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Service Mapping uses which discovery patterns? Select two answers.",
        options: [
          "Horizontal",
          "Top-down",
          "Manual mapping",
          "Tag-based"
        ],
        correct: [1, 3],
        explanation: "Service Mapping uses Top-down and Tag-based discovery patterns."
      },
      {
        id: "cg_59",
        domain: "Govern – Dashboards",
        type: "multiple",
        question: "CMDB Health Dashboard scorecards include (select three):",
        options: [
          "Completeness",
          "Correctness",
          "Compliance",
          "Cost"
        ],
        correct: [0, 1, 2],
        explanation: "The three CMDB Health Dashboard scorecards are Completeness, Correctness, and Compliance."
      },
      {
        id: "cg_60",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "CMDB Data Manager supports which features? Select three answers.",
        options: [
          "Data certification",
          "CI discovery",
          "Lifecycle policies",
          "Attestation policies"
        ],
        correct: [0, 2, 3],
        explanation: "CMDB Data Manager supports Data certification, Lifecycle policies, and Attestation policies."
      },
      {
        id: "cg_61",
        domain: "Govern – Health",
        type: "multiple",
        question: "Duplicate CI Remediation wizard can do which of the following? Select two answers.",
        options: [
          "Identify duplicate CIs",
          "Perform top-down discovery",
          "Merge or delete duplicates",
          "Create service maps"
        ],
        correct: [0, 2],
        explanation: "The Duplicate CI Remediation wizard can identify duplicate CIs and merge or delete them."
      },
      {
        id: "cg_62",
        domain: "Govern – Health",
        type: "multiple",
        question: "De-duplication templates provide what benefits? Select two answers.",
        options: [
          "Manual-only de-duplication",
          "Automated resolution in bulk",
          "CI import capabilities",
          "Attribute-based matching rules"
        ],
        correct: [1, 3],
        explanation: "De-duplication templates provide automated bulk resolution and attribute-based matching rules."
      },
      {
        id: "cg_63",
        domain: "Insight – Reporting",
        type: "multiple",
        question: "CMDB Query Builder allows users to (select two):",
        options: [
          "Build CMDB queries visually",
          "Perform agent-based scanning",
          "Use advanced AND/OR filters",
          "Schedule CI deletions"
        ],
        correct: [0, 2],
        explanation: "CMDB Query Builder enables visual query building and advanced AND/OR filtering."
      },
      {
        id: "cg_64",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "Unified Map is mainly used for (select two):",
        options: [
          "Visualizing CI relationships",
          "Importing CI data",
          "Showing dependency mapping",
          "Running ETL actions"
        ],
        correct: [0, 2],
        explanation: "Unified Map is used for visualizing CI relationships and showing dependency mapping."
      },
      {
        id: "cg_65",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "Intelligent Search provides which capabilities? Select two answers.",
        options: [
          "Natural Language Query (NLQ) understanding",
          "CMDB lifecycle policy creation",
          "CI de-duplication",
          "Advanced filtering options"
        ],
        correct: [0, 3],
        explanation: "Intelligent Search provides NLQ understanding and advanced filtering options."
      },
      {
        id: "cg_66",
        domain: "Insight – Reporting",
        type: "single",
        question: "What is the main purpose of CI Class Manager?",
        options: [
          "Managing service catalogs",
          "Centralized management of CMDB classes",
          "Scheduling discovery scans",
          "Generating ITSM reports"
        ],
        correct: [1],
        explanation: "CI Class Manager provides centralized management of CMDB classes."
      },
      {
        id: "cg_67",
        domain: "CI Classes & Tables",
        type: "single",
        question: "CI Class Manager displays the class hierarchy in which format?",
        options: [
          "Table view",
          "Kanban board",
          "Tree view",
          "Flow diagram"
        ],
        correct: [2],
        explanation: "CI Class Manager displays the class hierarchy in a Tree view format."
      },
      {
        id: "cg_68",
        domain: "Govern – Health",
        type: "multiple",
        question: "Which can be configured in CI Class Manager class settings? Select three answers.",
        options: [
          "Identification rules",
          "Reconciliation rules",
          "CMDB Health settings",
          "Release management workflows"
        ],
        correct: [0, 1, 2],
        explanation: "CI Class Manager allows configuring identification rules, reconciliation rules, and health settings."
      },
      {
        id: "cg_69",
        domain: "Govern – Health",
        type: "single",
        question: "Which feature helps ensure accuracy of CMDB data?",
        options: [
          "Creating custom dashboards",
          "Managing identification and reconciliation rules",
          "Editing UI policies",
          "Resetting CMDB tables"
        ],
        correct: [1],
        explanation: "Managing identification and reconciliation rules ensures accurate CMDB data."
      },
      {
        id: "cg_70",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which tab allows marking a class as a Principal Class?",
        options: [
          "Attributes",
          "Basic Info",
          "Identification Rules",
          "Suggested Relationships"
        ],
        correct: [1],
        explanation: "The Basic Info tab is where you mark a class as a Principal Class."
      },
      {
        id: "cg_71",
        domain: "CI Classes & Tables",
        type: "single",
        question: "What does the Principal Class flag do?",
        options: [
          "Makes the class read-only",
          "Restricts access to class data",
          "Filters CI reference fields to relevant CIs",
          "Deletes unused classes"
        ],
        correct: [2],
        explanation: "The Principal Class flag filters CI reference fields to show only relevant CIs."
      },
      {
        id: "cg_72",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Which can be configured in the Basic Info tab? Select three answers.",
        options: [
          "Display name",
          "Managed by group",
          "Default product model",
          "Discovery schedule"
        ],
        correct: [0, 1, 2],
        explanation: "The Basic Info tab allows configuring display name, managed by group, and default product model."
      },
      {
        id: "cg_73",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is the Extensible flag used for?",
        options: [
          "Allows Discovery to update CIs",
          "Determines if a class can be extended",
          "Locks the class record",
          "Restricts CI imports"
        ],
        correct: [1],
        explanation: "The Extensible flag determines whether a CI class can be extended (have child classes)."
      },
      {
        id: "cg_74",
        domain: "CI Classes & Tables",
        type: "multiple",
        question: "Who can create new CI classes? Select two answers.",
        options: [
          "itil",
          "admin",
          "sn_cmdb_admin",
          "personalize_dictionary"
        ],
        correct: [1, 2],
        explanation: "Users with admin or sn_cmdb_admin roles can create new CI classes."
      },
      {
        id: "cg_75",
        domain: "Govern – Health",
        type: "single",
        question: "What should be done before creating a new CI class?",
        options: [
          "Restart the instance",
          "Delete unused tables",
          "Install CMDB CI Class Models",
          "Disable reconciliation rules"
        ],
        correct: [2],
        explanation: "CMDB CI Class Models should be installed before creating new CI classes."
      },
      {
        id: "cg_76",
        domain: "Govern – Health",
        type: "multiple",
        question: "Why should new class creation be avoided unless necessary? Select two answers.",
        options: [
          "Can create license implications",
          "Reduces CMDB performance",
          "Can duplicate existing classes",
          "Breaks all relationships"
        ],
        correct: [0, 2],
        explanation: "Creating unnecessary classes can have license implications and may duplicate existing classes."
      },
      {
        id: "cg_77",
        domain: "CI Classes & Tables",
        type: "multiple",
        question: "Recommended approach when eliminating custom class technical debt? Select two answers.",
        options: [
          "Delete custom class directly",
          "Move CIs into baseline classes",
          "Identify a standard class to migrate to",
          "Rebuild the CMDB"
        ],
        correct: [1, 2],
        explanation: "Move CIs into baseline classes and identify standard classes to migrate to when eliminating technical debt."
      },
      {
        id: "cg_78",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "What can be managed under the Attributes tab? Select two answers.",
        options: [
          "Create new attributes",
          "Configure discovery schedule",
          "Make attributes mandatory",
          "Change lifecycle stage"
        ],
        correct: [0, 2],
        explanation: "Under the Attributes tab you can create new attributes and make them mandatory."
      },
      {
        id: "cg_79",
        domain: "Insight – Reporting",
        type: "single",
        question: "Identification rules help in:",
        options: [
          "Creating dashboards",
          "Uniquely identifying CIs",
          "Generating performance analytics",
          "Updating ACL permissions"
        ],
        correct: [1],
        explanation: "Identification rules help uniquely identify CIs to prevent duplicates."
      },
      {
        id: "cg_80",
        domain: "CMDB Architecture",
        type: "multiple",
        question: "Which attributes might appear in an identification rule? Select two answers.",
        options: [
          "Serial number",
          "Class",
          "Slot",
          "User role"
        ],
        correct: [0, 1],
        explanation: "Serial number and Class are common attributes used in identification rules."
      },
      {
        id: "cg_81",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "Dependent relationships allow you to (select two):",
        options: [
          "Map CI dependencies",
          "Configure approval rules",
          "Perform impact analysis",
          "Update licensing automatically"
        ],
        correct: [0, 2],
        explanation: "Dependent relationships allow mapping CI dependencies and performing impact analysis."
      },
      {
        id: "cg_82",
        domain: "Govern – Health",
        type: "multiple",
        question: "Reconciliation rules determine (select two):",
        options: [
          "Which discovery sources can update attributes",
          "Priority among multiple discovery sources",
          "Password requirements for CI updates",
          "Application installation rights"
        ],
        correct: [0, 1],
        explanation: "Reconciliation rules determine which sources can update attributes and their priority order."
      },
      {
        id: "cg_83",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What do Data Refresh rules control?",
        options: [
          "How quickly CIs are deleted",
          "When stale CI data can be refreshed",
          "How relationships are created",
          "Who owns the CI class"
        ],
        correct: [1],
        explanation: "Data Refresh rules control when and how stale CI data can be refreshed."
      },
      {
        id: "cg_84",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Suggested Relationships provide:",
        options: [
          "Mandatory CI links",
          "Predefined logical relationship recommendations",
          "Automated CI deletion",
          "ACL level permissions"
        ],
        correct: [1],
        explanation: "Suggested Relationships provide predefined logical relationship recommendations between classes."
      },
      {
        id: "cg_85",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which of the following is a valid Suggested Relationship?",
        options: [
          "Rack runs on Server",
          "Database runs on Server",
          "Server runs on Database",
          "Server provides power to Rack"
        ],
        correct: [1],
        explanation: "'Database runs on Server' is a valid logical suggested relationship."
      },
      {
        id: "cg_86",
        domain: "CSDM – Relationships",
        type: "multiple",
        question: "The 'All Relationship Rules' tab allows filtering by (select two):",
        options: [
          "Direction (inbound/outbound)",
          "CI ownership",
          "Relationship type",
          "User permissions"
        ],
        correct: [0, 2],
        explanation: "Relationship rules can be filtered by direction (inbound/outbound) and relationship type."
      },
      {
        id: "cg_87",
        domain: "Govern – Health",
        type: "single",
        question: "What does the Health tab help maintain?",
        options: [
          "Incident SLAs",
          "CMDB data completeness and compliance",
          "Payroll updates",
          "Application licensing"
        ],
        correct: [1],
        explanation: "The Health tab helps maintain CMDB data completeness and compliance."
      },
      {
        id: "cg_88",
        domain: "CSDM – Relationships",
        type: "single",
        question: "What does the CI List tab show?",
        options: [
          "All CIs belonging to the selected class",
          "All Incident records",
          "All Service Offerings",
          "All UI policies"
        ],
        correct: [0],
        explanation: "The CI List tab shows all CIs belonging to the selected class."
      },
      {
        id: "cg_89",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Pinned Classes are used to:",
        options: [
          "Restrict class access",
          "Quickly access frequently used classes",
          "Archive old classes",
          "Enable discovery"
        ],
        correct: [1],
        explanation: "Pinned Classes provide quick access to frequently used CI classes in CI Class Manager."
      },
      {
        id: "cg_90",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is the traditional non-Class Manager method to configure CMDB items?",
        options: [
          "Using Discovery dashboards",
          "Navigating individual CMDB applications in the Application Navigator",
          "Using update sets only",
          "Uploading CSV files"
        ],
        correct: [1],
        explanation: "The traditional method was navigating individual CMDB applications in the Application Navigator."
      },
      {
        id: "cg_91",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which CMDB tool helps visualize CI dependencies and assess impact of outages?",
        options: [
          "CMDB Query Builder",
          "Unified Map",
          "Relationship Map",
          "Discovery Dashboard"
        ],
        correct: [1],
        explanation: "Unified Map visualizes CI dependencies and helps assess the impact of outages."
      },
      {
        id: "cg_92",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which CMDB Workspace tab focuses on tasks and actions that a CI owner or admin needs to perform?",
        options: [
          "Insights",
          "My Work",
          "Health",
          "Relationships"
        ],
        correct: [1],
        explanation: "The My Work tab in CMDB Workspace focuses on tasks and actions for CI owners/admins."
      },
      {
        id: "cg_93",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CMDB feature uses 'Important Actions' tiles to surface key issues for configuration managers?",
        options: [
          "CMDB Health Dashboard",
          "CMDB Workspace Home",
          "Intelligent Search",
          "CMDB Data Manager"
        ],
        correct: [1],
        explanation: "CMDB Workspace Home uses Important Actions tiles to surface key issues."
      },
      {
        id: "cg_94",
        domain: "Insight – Reporting",
        type: "single",
        question: "Which CMDB Health sub-metric belongs under the Compliance KPI?",
        options: [
          "Orphan CIs",
          "Required attributes",
          "Audit rules",
          "Duplicate CIs"
        ],
        correct: [2],
        explanation: "Audit rules is a sub-metric under the Compliance KPI."
      },
      {
        id: "cg_95",
        domain: "Insight – Reporting",
        type: "single",
        question: "Which CMDB Health sub-metric belongs under the Completeness KPI?",
        options: [
          "Required attributes",
          "Duplicate CIs",
          "Orphan CIs",
          "Staleness"
        ],
        correct: [0],
        explanation: "Required attributes is a sub-metric under the Completeness KPI."
      },
      {
        id: "cg_96",
        domain: "Insight – Reporting",
        type: "single",
        question: "Which CMDB Health sub-metric belongs under the Correctness KPI?",
        options: [
          "Orphan CIs",
          "Required attributes",
          "Audit rules",
          "Lifecycle mapping"
        ],
        correct: [0],
        explanation: "Orphan CIs is a sub-metric under the Correctness KPI."
      },
      {
        id: "cg_97",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which feature allows you to scope CMDB Health scores by a specific group of CIs, such as 'Windows Servers in EMEA'?",
        options: [
          "CI Class Manager",
          "CMDB Groups for Health",
          "CMDB Data Manager",
          "Service Mapping"
        ],
        correct: [1],
        explanation: "CMDB Groups for Health allow scoping health scores to specific CI groups like regional servers."
      },
      {
        id: "cg_98",
        domain: "CSDM – Domains & Objects",
        type: "single",
        question: "A governance team wants to move from legacy status fields to CSDM lifecycle stages and statuses. What should they configure?",
        options: [
          "Lifecycle stage status table only",
          "Lifecycle mappings",
          "CI Class attributes",
          "Discovery patterns"
        ],
        correct: [1],
        explanation: "Lifecycle mappings are used to map legacy status fields to CSDM lifecycle stages."
      },
      {
        id: "cg_99",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CMDB Data Manager policy type is best to periodically verify key data on active servers?",
        options: [
          "Delete",
          "Archive",
          "Certification",
          "Attestation only for retired CIs"
        ],
        correct: [2],
        explanation: "Certification policies are best for periodically verifying key data on active servers."
      },
      {
        id: "cg_100",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which policy type in CMDB Data Manager can be used to 'soft remove' CIs while allowing later restoration?",
        options: [
          "Delete",
          "Archive",
          "Retire",
          "Decommission"
        ],
        correct: [1],
        explanation: "Archive policies soft-remove CIs while retaining the ability to restore them later."
      },
      {
        id: "cg_101",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CMDB Data Manager policy type is typically configured for active CIs to validate specific conditions are true?",
        options: [
          "Attestation",
          "Certification",
          "Archive",
          "Delete"
        ],
        correct: [1],
        explanation: "Certification policies validate that specific conditions are true for active CIs."
      },
      {
        id: "cg_102",
        domain: "CI Classes & Tables",
        type: "single",
        question: "In CI Class Manager, where can you see all CIs that belong to a given class and quickly navigate to them?",
        options: [
          "Basic Info tab",
          "Attributes tab",
          "CI List tab",
          "Health tab"
        ],
        correct: [2],
        explanation: "The CI List tab shows all CIs belonging to a given class."
      },
      {
        id: "cg_103",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CI Class Manager feature helps a CI Class Owner focus on classes they own most often?",
        options: [
          "Pinned Classes",
          "Favorites filter",
          "Top-N Classes",
          "Lifecycle view"
        ],
        correct: [0],
        explanation: "Pinned Classes help CI Class Owners quickly access their frequently managed classes."
      },
      {
        id: "cg_104",
        domain: "CSDM – Relationships",
        type: "single",
        question: "Which feature is used to define default relationship suggestions between classes such as 'Application runs on Server'?",
        options: [
          "Relationship Map",
          "Suggested Relationships",
          "Query Builder",
          "Unified Map"
        ],
        correct: [1],
        explanation: "Suggested Relationships define default relationship recommendations between CI classes."
      },
      {
        id: "cg_105",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is the impact of marking a class as 'not discoverable'?",
        options: [
          "It will be removed from discovery schedules",
          "Discovery will not attempt to insert or update CIs of that class",
          "It disables manual creation",
          "It hides the class from CI references"
        ],
        correct: [1],
        explanation: "Marking a class as not discoverable means Discovery won't insert or update CIs of that class."
      },
      {
        id: "cg_106",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Where can you configure whether a given class should appear as a Principal Class?",
        options: [
          "Attributes tab in Class Manager",
          "Basic Info tab in Class Manager",
          "CMDB Health Dashboard",
          "CMDB Data Manager"
        ],
        correct: [1],
        explanation: "Principal Class designation is configured on the Basic Info tab in CI Class Manager."
      },
      {
        id: "cg_107",
        domain: "Govern – Lifecycle",
        type: "multiple",
        question: "Which two roles are typically involved when changing CI class ownership and group mappings?",
        options: [
          "sn_cmdb_admin",
          "itil",
          "cmdb_query_builder",
          "CI Class Owner"
        ],
        correct: [0, 3],
        explanation: "sn_cmdb_admin and CI Class Owner roles are typically involved in class ownership changes."
      },
      {
        id: "cg_108",
        domain: "Govern – Dashboards",
        type: "single",
        question: "Which combination is best practice for resolving duplicate CIs?",
        options: [
          "CMDB Health + De-duplication Dashboard + Duplicate CI Remediator",
          "Discovery only",
          "Imports only",
          "Service Mapping only"
        ],
        correct: [0],
        explanation: "The best practice uses CMDB Health + De-duplication Dashboard + Duplicate CI Remediator together."
      },
      {
        id: "cg_109",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CMDB tool is recommended for bulk resolution of many similar duplicate CIs based on pre-defined logic?",
        options: [
          "Duplicate CI Remediator (per CI)",
          "De-duplication Templates",
          "CMDB Query Builder",
          "CMDB Data Manager delete policies"
        ],
        correct: [1],
        explanation: "De-duplication Templates are recommended for bulk resolution of similar duplicate CIs."
      },
      {
        id: "cg_110",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "Which CMDB Workspace feature allows natural language-style filtering like 'Show all Linux servers in Toronto'?",
        options: [
          "Unified Map",
          "Natural Language Query (NLQ) in CMDB Workspace",
          "Query Builder only",
          "Data Manager"
        ],
        correct: [1],
        explanation: "NLQ in CMDB Workspace allows natural language-style filtering of CI data."
      }
    ]
  }
};
