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
          "To import data from external sources",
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
          "Data Manager",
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
          "An annual review cycle for CMDB data",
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
          "To define CI lifecycle stages",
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
          "The table is excluded from IRE processing",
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
          "To schedule data imports",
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
          "Only during delete operations",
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
          "A task to update CI attributes",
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
          "reconcileCI()",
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
          "A CI that has been partially deleted",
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
          "reconcileAllCIs()",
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
          "SCCM",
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
          "To manage user authentication",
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
          "CMDB Query Builder",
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
          "Serial Number and IP Address",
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
          "No IRE rules needed",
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
          "The number of API calls made",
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
          "IRE only works with Discovery",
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
          "CreateOrUpdateCIEnhanced()",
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
          "Discovery manages Service Graph Connectors",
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
          "The CMDB backup timestamp",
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
          "Only Service Graph Connectors",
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
          "The CI is deleted",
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
          "To test Service Graph Connector configs",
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
          "Manual SQL insertion",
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
          "8",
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
          "Configuration",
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
          "CIs with duplicate relationships",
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
          "120 days",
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
          "Whether CIs are free of duplicates",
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
          "Relationship and Containment",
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
          "A CI with duplicate attributes",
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
          "A rule that schedules Discovery scans",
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
          "Monthly View, Quarterly View, and Annual View",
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
          "CMDB Query Builder",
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
          "CI creation timestamps",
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
          "Only the newest CI",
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
          "Relationships created by different sources",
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
          "A relationship between different domains",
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
          "Classes that cannot be modified",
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
          "current_state and target_state",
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
          "Only through the admin console",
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
          "Configuring CSDM layers",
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
          "Only in Class View",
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
          "Fields that contain duplicate values",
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
          "Audit certification status",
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
          "By auditing relationship types",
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
          "Generate health reports",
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
          "Have been updated within 60 days",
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
          "Relationship health",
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
          "Configuration",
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
          "Node Linking Query",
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
          "Creating CI classes",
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
          "A display of CSDM layers",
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
          "Viewing license dependencies",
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
          "Discover, Configure, Deploy, Monitor",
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
          "License utilization reports",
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
          "Discovery Dashboard",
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
          "CI user access logs",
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
          "Only through scheduled reports",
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
          "Only CI class distribution",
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
          "A third-party integration",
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
          "Only create new CIs",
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
          "Modify health rules",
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
          "Service Graph Connector status",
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
          "Excel Plugin",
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
          "Comprehensive Service Design Method",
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
          "Simplified user interface",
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
          "Ideation & Strategy",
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
          "7",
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
          "They are open source",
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
          "Core, Extended, and Custom Services",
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
          "Use only automated relationship creation",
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
          "They only support ServiceNow data sources",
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
          "Design & Planning",
        ],
        correct: [0, 1, 3],
        explanation: "Foundation, Service Consumption, and Design & Planning are valid CSDM data domains. Database Administration is not."
      }
    ]
  }
,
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
          "De-duplication Templates",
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
          "Retire",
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
          "Create a new CMDB class",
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
          "Any updates for the SCCM Service Graph Connector will be skipped during the upgrade",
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
          "Be fully operational and in use",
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
          "Fly",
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
          "Hide the 'Assigned to' field on the asset record and create a new field that dot walks to the related CI",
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
          "The de-duplication dashboard on the CMDB workspace",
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
          "Create a business rule",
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
          "CI Class Manager and Health Preferences",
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
          "1. Add Application Service and Configuration Item classes. 2. Configure relationships. 3. Add Operational Status and Name as columns. 4. Run query.",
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
          "Identifies the IT infrastructure with a vulnerability",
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
          "Class Info > Attributes",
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
          "Reconciliation Rules",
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
          "60 days",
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
          "Required",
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
          "Enables auto population of the assignment group field to dynamically route changes",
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
          "Service Graph Connector",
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
          "Set a default value on the Service Owner field so that it is never empty",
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
          "CMDB Workspace",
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
          "Saved queries window on the Insights tab",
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
          "Windows 2019 Datacenter",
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
          "By using the Principal Class check box on the CI Class Manager's Basic Info tab",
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
          "Map can be zoomed in and out",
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
          "Owned by Group",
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
          "Resolve any incomplete field mappings identified in the Discrepancy Report",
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
          "The CI data must be from an authorized Service Graph Connector",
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
          "Main Record",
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
          "CI Class Manager",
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
          "Class Downgrade",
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
          "Reduced hardware costs",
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
          "Support group",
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
          "Run",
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
          "Create a new CI class in CI Class Manager but avoid setting up inheritance",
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
          "Duplicate CI Remediator",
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
          "Imports Microsoft SCCM/Intune data into the CMDB",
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
          "IntegrationHub ETL",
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
          "Compliance",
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
          "Both will be inserted as new records",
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
          "Automated Remediations",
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
          "Published to Business Users and underpins one or more business capabilities",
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
          "Provides the ability to resolve certification policy tasks",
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
          "To populate the CMDB from multiple data sources",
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
          "Certification",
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
          "Utilize the Duplicate CI Remediator Wizard",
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
          "CMDB feature adoption tile under the Insights tab",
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
          "glide.identification_engine.multisource_non_cmdb_ci_enabled",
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
          "Life Cycle Stage Status [life_cycle_stage_status]",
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
          "IntegrationHub ETL",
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
          "Offers automated scripts to resolve poorly performing metrics",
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
          "Windows Support",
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
          "Use the Duplicate CI Remediator to merge duplicate location records",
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
          "Ensure one-to-one physical mapping between Asset and CI",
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
          "Assigned to",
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
          "Saved queries",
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
          "To reconcile specific attributes based on data sources",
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
          "Create an Information Object to represent patient information and link it to the Business Application",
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
          "Certification",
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
          "ci_cmdb",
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
          "Mapped services provide visibility to the business impact of an alert",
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
          "CI Identifiers module",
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
          "Dynamic CI Group",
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
          "Service Consumption (Sell/Consume)",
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
          "Service Delivery (Manage Technical)",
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
          "Most recent discovery (last_discovery)",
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
          "Customer Service Manager, Infrastructure Manager",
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
          "Help analyze and fix issues",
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
          "Application > Used by::Uses > Server",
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
          "Use a scheduled data import from an external source",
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
          "Attributes",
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
          "Walk",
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
          "Completeness",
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
          "IT Asset Manager",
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
          "CMDB Data Manager",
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
          "Data Classification",
        ],
        correct: [2],
        explanation: "Information Object is the CSDM class used to represent and track PII and other sensitive data types related to Business Applications."
      }
    ]
  }
,
  "cisdf-exam2": {
    name: "CIS-DF Practice Exam 2 (56 Questions)",
    questions: [
      {
        id: "e2_1",
        domain: "CSDM – Relationships",
        type: "single",
        question: "A CMDB Architect intends to build a CMDB using CSDM guidance. Which CMDB tables will the architect use to build the CSDM Sell/Consume domain?",
        options: [
          "Business Service Offering, Business Service",
          "Business Capability, Information Object, Business Application",
          "Application Service, Technology Management Service, Technology Management Offering",
        ],
        correct: [0],
        explanation: "The Sell/Consume domain uses Business Service Offering and Business Service tables."
      },
      {
        id: "e2_4",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A CMDB Data Owner wants better insights on data sources. After installing Service Graph Connector Central plugin, which workspace has the new tab?",
        options: [
          "Service Graph Connector Workspace",
          "CMDB Workspace",
          "Discovery Admin Workspace",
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
          "Archive",
        ],
        correct: [3],
        explanation: "Archive policy removes records but retains the ability to restore them within a specified period."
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
          "Service Delivery",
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
          "Content controls",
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
          "Archive",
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
          "Uses automation to remediate potential risks",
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
          "In any lifecycle state",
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
          "Duplicate CIs from different data sources",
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
          "Important actions tile under Home tab",
        ],
        correct: [2],
        explanation: "De-duplication tasks from IRE are located under the Important actions tile on the Home tab."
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
          "Service Delivery (Manage Technical Services)",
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
          "Duplicate CI Remediator",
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
          "Adjust metrics using exclusion rules to improve scores",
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
          "IntegrationHub ETL connection to SCCM",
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
          "sn_cmdb_admin",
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
          "Archive",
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
          "50",
        ],
        correct: [1],
        explanation: "For Windows Server using 'most reported' rule, 75 appears twice (Tivoli and ServiceNow), which is the most reported value."
      },
      {
        id: "e2_23",
        domain: "CSDM – Relationships",
        type: "single",
        question: "User endpoint devices populate 'Assigned to' on Computer CIs. The Asset team wants it populated on the related Asset. What action?",
        options: [
          "Use the Asset-CI Field Mapping module to create a rule to replicate 'Assigned to'",
          "Configure a business rule on the computer table to script-populate the asset",
          "Hide the 'Assigned to' field on the asset and dot-walk to the CI",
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
          "Business Criticality in the Service Offering",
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
          "Service Offering",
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
          "Describes data exchanged between an API interface and an Application",
        ],
        correct: [1],
        explanation: "An information object describes the logical data to the Business Applications, useful for tracking regulatory compliance."
      },
      {
        id: "e2_29",
        domain: "CI Classes & Tables",
        type: "single",
        question: "A CMDB Administrator is working in CI Class Manager on the Basic Info tab. How can the class be set as a Principal Class?",
        options: [
          "Click the Principal Class UI Action button",
          "Check the Principal Class check box",
          "Select 'Yes' from the Principal Class choice list",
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
          "Service Mapping Data Foundation Dashboard",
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
          "Service Portfolio",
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
          "Port",
        ],
        correct: [1],
        explanation: "Configuration File Path uniquely identifies different installations of the same application on the same server."
      },
      {
        id: "e2_34",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB CI Class Owner responsible for Windows Servers needs to manage the class. Which CI Class Manager feature helps?",
        options: [
          "Search CI Classes",
          "Pinned Classes",
          "CI Favorites",
        ],
        correct: [1],
        explanation: "Pinned Classes allows CI Class Owners to quickly access classes they frequently manage."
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
          "Set the coalesce on two mappings within the transform map",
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
          "Completeness",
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
          "glide.identification_engine.multisource.recompute.max.ci.limit",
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
          "Technology Management Service Offering (Technical Service Offering)",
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
          "CMDB Health Dashboard > Audit tab",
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
          "Create a custom script to manually adjust incoming data",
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
          "Business Service Map",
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
          "Service Graph Connectors",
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
          "Observability",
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
          "Criterion attributes",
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
          "Agent Client Collector (ACC)",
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
          "CMDB Data Manager",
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
          "Allowing IT teams to modify CMDB records as needed",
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
          "Support group",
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
          "Attributes",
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
          "Use a CMDB Query to include application services and related infrastructure",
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
          "Fields populated by customization have a special tag in the CMDB",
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
          "Discovery",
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
          "Activate 'Group scores by region' in health settings",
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
          "Identification Rules",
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
          "Service Graph Connector",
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
          "Attestation, Retire, and Certification",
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
          "CMDB 360/Multisource CMDB",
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
          "Provides a centralized view of configuration items and their relationships",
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
          "Import Sets and Transform Maps",
        ],
        correct: [2],
        explanation: "Service Graph Connector minimizes technical debt by providing a supported, standardized integration method."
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
          "CMDB Audit Business Rule",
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
          "Foundation",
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
          "Life cycle mappings",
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
          "Most Related Items",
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
          "Active by default",
        ],
        correct: [2],
        explanation: "The CMDB and CSDM Data Foundations Dashboard is a free application available on the ServiceNow Store."
      }
    ]
  }
,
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
          "CI relationship depth",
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
          "ITSM Manager",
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
          "Import Sets",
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
          "Completeness",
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
          "Generate reports",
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
          "Service Mapping",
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
          "Create CI classes",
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
          "IntegrationHub",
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
          "A discovery tool",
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
          "Manual CI creation",
        ],
        correct: [1],
        explanation: "CSDM provides a prescriptive framework with guidance on how to structure and organize data in ServiceNow."
      }
    ]
  }
,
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
          "Streamlining incident and change management",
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
          "Attestation tracks acknowledgement the CI still exists, while Data Certification requires validating specific attributes",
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
          "Certification",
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
          "Correctness",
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
          "Initial, Developing, Defined, Managed",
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
          "Table API (REST API or SOAP API)",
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
          "Devices that intermittently connect to the network",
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
          "onBefore",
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
          "The Apache Web Server CI will be reclassified as a Web Server CI",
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
          "Application Service environment attribute",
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
          "Report Data",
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
          "Scheduled Jobs",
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
          "Build and Integration (Build)",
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
          "Class Downgrade",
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
          "Business Applications and Information Objects",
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
          "De-duplication templates",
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
          "One-to-many",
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
          "It provides actionable insights to improve data quality and completeness",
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
          "Use the default configured CMDB Health Dashboard",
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
          "Create an archive policy",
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
          "Identify blackout windows for the change",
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
          "Service Portfolio Management",
        ],
        correct: [0],
        explanation: "Discovery provides detailed operational-level data on business services and infrastructure that improves incident resolution."
      }
    ]
  }
,
  "youtube-dumps": {
    name: "YouTube Dumps (22 Questions)",
    questions: [
      {
        id: "yt_1",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB CI class owner responsible for the Windows servers needs to manage the Windows Server class. Which CI Class Manager feature will help the CI class owner streamline this task?",
        options: [
          "CI favorites",
          "Pinned classes",
          "Search CI classes",
        ],
        correct: [0],
        explanation: "CI favorites allow CI Class Owners to quickly access the classes they manage frequently."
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
          "Oldest created",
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
          "The customization will prevent the SGC from executing without an approval record attached to the affected mapping record",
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
          "Delete",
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
          "Activate the dashboard system property",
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
          "Health Inclusion Rules",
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
          "SCCM Service Graph Connector",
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
          "Set the coalesce on two mappings within the transform map",
        ],
        correct: [2],
        explanation: "Setting the system property to utilize the IRE within transform maps ensures proper identification and prevents duplicates."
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
          "Archive and Delete",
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
          "Attributes",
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
          "CI Class Manager",
        ],
        correct: [0],
        explanation: "CMDB Data Foundation Playbooks provide structured guidance for identifying and addressing data gaps."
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
          "CMDB Health Dashboard > Duplicate CIs tab",
        ],
        correct: [2],
        explanation: "Generated tasks from CMDB Data Manager policies are managed in the CMDB Workspace > My Work tab."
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
          "CMDB Audit Business Rule",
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
          "Percentage of custom status values for CI lifecycle stages",
        ],
        correct: [0],
        explanation: "The 'Application services with business application relationships' playbook provides the context needed for risk estimation."
      },
      {
        id: "yt_21",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A CMDB Administrator has been tasked with gathering information for a presentation to leadership and needs duplicate CI, orphan CI, and stale CI metrics. Which scorecard provides this?",
        options: [
          "Compliance",
          "Correctness",
          "Completeness",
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
          "System Properties",
        ],
        correct: [1],
        explanation: "Principal Classes are designated in CI Class Manager on the Basic Info tab."
      },
      {
        id: "yt_24",
        domain: "Govern – Lifecycle",
        type: "single",
        question: "A Configuration Manager wants to use the Unified Map. Where would it be accessed?",
        options: [
          "CMDB Workspace",
          "CI Class Manager",
          "CMDB Data Manager",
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
          "All",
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
          "The Service Graph Connector upgrade refuses to start",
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
          "Managed by group",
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
          "itil_admin and personalize_form",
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
          "Audit",
        ],
        correct: [2],
        explanation: "Certification policies create tasks allowing assigned individuals to update and validate specific CI fields."
      }
    ]
  }
,
  "chatgpt": {
    name: "ChatGPT Practice (107 Questions)",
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
          "IP-based discovery",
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
          "Replaces the need for the CMDB",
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
          "Network interface details",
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
          "IntegrationHub ETL",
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
          "Exploration",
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
          "Updating lifecycle status",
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
          "Updating discovery ranges",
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
          "Support group owners",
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
          "HTTPS scraping",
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
          "Trigger change requests",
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
          "They require no configuration",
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
          "Hardware lifecycle discovery",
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
          "CI classes need manual reclassification",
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
          "On-premise printers",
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
          "IRE rules",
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
          "Reduce licensing cost",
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
          "/32",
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
          "Generate support group assignments",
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
          "Update IRE identification rules",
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
          "Change group",
        ],
        correct: [0, 1, 2],
        explanation: "CPU/memory, operating system, and MAC address are all discoverable by ServiceNow Discovery."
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
          "CMDB source",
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
          "IntegrationHub ETL",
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
          "PowerShell only",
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
          "Create CMDB groups",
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
          "Hardware scanning",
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
          "Discovery",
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
          "Add a new probe",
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
          "Role-based access",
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
          "Static and dynamic rules can coexist",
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
          "CMDB Data Manager",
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
          "CMDB patterns",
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
          "Custom ACL patterns",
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
          "Enforcing CMDB ACLs",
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
          "IntegrationHub ETL",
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
          "Running top-down patterns",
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
          "Approving change requests",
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
          "They are intended only for HR data",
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
          "The connector must be reinstalled",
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
          "Email gateways only",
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
          "Manual form entry",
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
          "ACC",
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
          "Run Discovery afterwards",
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
          "Delete duplicate CIs automatically",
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
          "Alphabetically earliest",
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
          "Change tasks",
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
          "Service Mapping + Unified Map",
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
          "To remove the need for governance",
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
          "CMDB Health Dashboard",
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
          "Discovery without IRE",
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
          "Retirement",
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
          "Only displays dashboards",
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
          "Agentless discovery",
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
          "Agent Client Collector",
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
          "IntegrationHub ETL",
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
          "Discovery",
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
          "Duplicate CI records",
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
          "Tag-based",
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
          "Cost",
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
          "Attestation policies",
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
          "Create service maps",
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
          "Attribute-based matching rules",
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
          "Schedule CI deletions",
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
          "Running ETL actions",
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
          "Advanced filtering options",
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
          "Generating ITSM reports",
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
          "Flow diagram",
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
          "Release management workflows",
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
          "Resetting CMDB tables",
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
          "Suggested Relationships",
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
          "Deletes unused classes",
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
          "Discovery schedule",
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
          "Restricts CI imports",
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
          "personalize_dictionary",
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
          "Disable reconciliation rules",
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
          "Breaks all relationships",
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
          "Rebuild the CMDB",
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
          "Change lifecycle stage",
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
          "Updating ACL permissions",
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
          "User role",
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
          "Update licensing automatically",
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
          "Application installation rights",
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
          "Who owns the CI class",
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
          "ACL level permissions",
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
          "Server provides power to Rack",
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
          "User permissions",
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
          "Application licensing",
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
          "All UI policies",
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
          "Enable discovery",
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
          "Uploading CSV files",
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
          "Discovery Dashboard",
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
          "Relationships",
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
          "CMDB Data Manager",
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
          "Duplicate CIs",
        ],
        correct: [2],
        explanation: "Audit rules is a sub-metric under the Compliance KPI."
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
          "Service Mapping",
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
          "Discovery patterns",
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
          "Attestation only for retired CIs",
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
          "Decommission",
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
          "Delete",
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
          "Health tab",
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
          "Lifecycle view",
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
          "Unified Map",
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
          "It hides the class from CI references",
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
          "CMDB Data Manager",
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
          "CI Class Owner",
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
          "Service Mapping only",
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
          "CMDB Data Manager delete policies",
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
          "Data Manager",
        ],
        correct: [1],
        explanation: "NLQ in CMDB Workspace allows natural language-style filtering of CI data."
      }
    ]
  }
,
  "cmdb-csdm-quiz": {
    name: "CMDB & CSDM Quiz Q&A (104 Questions)",
    questions: [
      {
        id: "cq_1",
        domain: "Govern – Data Manager & Policies",
        type: "multiple",
        question: "Which two activities are part of ‘operationalizing’ the CMDB? (Select 2)",
        options: [
          "Publishing an internal wiki page about CMDB",
          "Embedding CI lookups in IPC forms and automation",
          "Automating change impact analysis using relationships",
          "Hiding the CI field to simplify forms",
        ],
        correct: [1],
        explanation: "The correct answer is: Embedding CI lookups in IPC forms and automation. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_2",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "What’s the first step to operationalize CMDB value across ITSM?",
        options: [
          "Migrate all assets into the CMDB",
          "Publish a schema map to Conuence",
          "Tie CI usage with required CI references",
          "Disable free text categorization on incidents",
        ],
        correct: [2],
        explanation: "The correct answer is: Tie CI usage with required CI references. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_3",
        domain: "General CIS-DF",
        type: "multiple",
        question: "A spike in ‘Compliance’ violations on CMDB Health most likely indicates which two issues? (Select 2)",
        options: [
          "Classes not enabled for Discovery",
          "Missing required attributes",
          "Incorrect relationship cardinalities",
          "Fields not meeting regex/value policies",
        ],
        correct: [2],
        explanation: "The correct answer is: Incorrect relationship cardinalities. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_4",
        domain: "General CIS-DF",
        type: "single",
        question: "Which Workspace feature helps triage class-specific data quality and tasks in one place?",
        options: [
          "CMDB Workspace tiles and guided actions",
          "Guided Setup for ITSM",
          "Event Management Workbench",
          "Incident Workspace ‘Agent Assist’",
        ],
        correct: [0],
        explanation: "The correct answer is: CMDB Workspace tiles and guided actions. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_5",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "Which action best prevents ‘custom attribute sprawl’ over time?",
        options: [
          "Add all attributes at base table cmdb_ci",
          "Permit any team to add attributes on demand",
          "Require design review for business value and correct class level before adding attributes",
          "Replace attributes with tags before adding attributes",
        ],
        correct: [0],
        explanation: "The correct answer is: Add all attributes at base table cmdb_ci. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_6",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "You find 12 custom classes added under ‘Server’ that mirror OOTB chil- dren. What do you do?",
        options: [
          "Leave as is to avoid risk",
          "Reclassify into OOTB classes",
          "Flatten to base cmdb_ci",
          "Create more customs for clarity",
        ],
        correct: [1],
        explanation: "The correct answer is: Reclassify into OOTB classes. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_7",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which process ensures CI lifecycle transitions (e.g., from ‘Operational’ to ‘Retired’) are applied consistently?",
        options: [
          "Data Manager retirement policies",
          "Manual updates by agents",
          "CAB notes during change approval",
          "Discovery schedules",
        ],
        correct: [0],
        explanation: "The correct answer is: Data Manager retirement policies. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_8",
        domain: "Govern – Data Manager & Policies",
        type: "multiple",
        question: "Which two stakeholder groups should be permanent members of the CMDB CCB? (Select 2)",
        options: [
          "External auditors",
          "Enterprise Architects",
          "Tier-1 Service Desk",
          "Configuration Manager Process Owner",
        ],
        correct: [1, 3],
        explanation: "The correct answer is: Enterprise Architects, Configuration Manager Process Owner. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_9",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which statement about asset vs CI lifecycle is correct?",
        options: [
          "A CI always maps to exactly one asset forever",
          "One asset can correspond to multiple CIs over time as it’s redeployed",
          "Assets are always non-operational; CIs are always financial",
          "Deleting an asset deletes the CI automatically",
        ],
        correct: [0],
        explanation: "The correct answer is: A CI always maps to exactly one asset forever. CI lifecycle uses a two-tier model: Stage (high-level like Operational, End of Life) stored in life_cycle_stage, and Status (granular like In Use, In Maintenance) stored in life_cycle_stage_status. The life_cycle_mapping table maps legacy status values to CSDM lifecycle pairs. life_cycle_object determines available statuses by CI type."
      },
      {
        id: "cq_10",
        domain: "General CIS-DF",
        type: "single",
        question: "What does the ‘Coverage’ metric in CMDB Health primarily measure?",
        options: [
          "Percent of policy rules met in CMDB",
          "Number of CI relationships per CI in CMDB",
          "Percent of required attributes filled in CMDB",
          "Proportion of in-scope infrastructure actually represented in CMDB",
        ],
        correct: [0],
        explanation: "The correct answer is: Percent of policy rules met in CMDB. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_11",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "How do you enforce that every Application Service has an owning group?",
        options: [
          "Compliance rule in CMDB Health",
          "Rely on Discovery patterns to set it CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 2/85",
          "Populate via business rule on view",
          "Let Incident auto-assignment infer ownership",
        ],
        correct: [0],
        explanation: "The correct answer is: Compliance rule in CMDB Health. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_12",
        domain: "Govern – Data Manager & Policies",
        type: "multiple",
        question: "Which two tools help visualize and validate relationship cardinality during governance? (Select 2)",
        options: [
          "Schema Map",
          "Unified Map / Dependency Views",
          "Change Calendar",
          "SLM dashboards",
        ],
        correct: [0, 1],
        explanation: "The correct answer is: Schema Map, Unified Map / Dependency Views. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_13",
        domain: "General CIS-DF",
        type: "single",
        question: "You detect frequent accidental deletes from a source import. What guard should you add?",
        options: [
          "Disable ACLs on cmdb_ci",
          "Turn ofl IRE",
          "Quarantine stage with review plus ‘retire-then-delete’ policy",
          "Reduce import frequency",
        ],
        correct: [2],
        explanation: "The correct answer is: Quarantine stage with review plus ‘retire-then-delete’ policy. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_14",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which CMDB Health metric would ag unexpected values like ‘n/a’ in lifecycle fields?",
        options: [
          "Compliance",
          "Completeness",
          "Coverage",
          "Timeliness",
        ],
        correct: [0],
        explanation: "The correct answer is: Compliance. CI lifecycle uses a two-tier model: Stage (high-level like Operational, End of Life) stored in life_cycle_stage, and Status (granular like In Use, In Maintenance) stored in life_cycle_stage_status. The life_cycle_mapping table maps legacy status values to CSDM lifecycle pairs. life_cycle_object determines available statuses by CI type."
      },
      {
        id: "cq_15",
        domain: "General CIS-DF",
        type: "single",
        question: "What’s a pragmatic KPI to evidence CMDB value to execs?",
        options: [
          "Lines of custom scripts removed",
          "Number of CIs in the CMDB",
          "Reduction in failed changes correlated with higher completeness",
          "Count of import sets executed",
        ],
        correct: [0],
        explanation: "The correct answer is: Lines of custom scripts removed. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_16",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "Which Data Manager policy type would you use to task owners to attest ‘Managed by group’ quarterly?",
        options: [
          "Certification policy",
          "Retirement policy",
          "Deduplication policy",
          "Identification policy",
        ],
        correct: [0],
        explanation: "The correct answer is: Certification policy. CMDB Data Manager automates CI lifecycle governance through policies: Attestation (confirm CI still exists), Data Certification (validate specific attribute values), Archive (move stale CIs), and Retirement (end-of-life CIs). Policies generate tasks assigned to class owners or designated groups. The CI Class Manager designates group ownership."
      },
      {
        id: "cq_17",
        domain: "General CIS-DF",
        type: "single",
        question: "Which role should NOT typically be combined with CMDB Admin to preserve checks and balances?",
        options: [
          "CMDB Process Owner",
          "Service Owner",
          "Change Manager",
          "IT Asset Manager",
        ],
        correct: [0],
        explanation: "The correct answer is: CMDB Process Owner. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_18",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "What is the most reliable signal to retire a CI representing a cloud VM?",
        options: [
          "Manual request from any user",
          "Incident inactivity for 30 days",
          "Change calendar gaps",
          "Cloud provider events via connector",
        ],
        correct: [3],
        explanation: "The correct answer is: Cloud provider events via connector. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_19",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "When configuring deduplication templates, what should you avoid?",
        options: [
          "Using FQDN",
          "Including serial number or GUID",
          "Matching only on display name",
          "Combining multiple identifiers",
        ],
        correct: [2],
        explanation: "The correct answer is: Matching only on display name. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_20",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which artifact best captures allowed classes, required attributes, and re- lationship rules for a given use case?",
        options: [
          "CAB minutes",
          "CMDB data model design document",
          "Incident knowledge article",
          "Change model",
        ],
        correct: [1],
        explanation: "The correct answer is: CMDB data model design document. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_21",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which CMDB Health metric most directly measures data freshness?",
        options: [
          "Timeliness",
          "Compliance",
          "Completeness",
          "Coverage",
        ],
        correct: [0],
        explanation: "The correct answer is: Timeliness. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_22",
        domain: "General CIS-DF",
        type: "single",
        question: "You need to prevent non-standard values for ‘Operational status’. What’s the right control?",
        options: [
          "Allow any value and clean monthly",
          "Hide the field from forms",
          "Free-text string with UI Policy",
          "Use choice list constraints and compliance policy checks CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 4/85",
        ],
        correct: [3],
        explanation: "The correct answer is: Use choice list constraints and compliance policy checks CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 4/85. CI lifecycle uses a two-tier model: Stage (high-level like Operational, End of Life) stored in life_cycle_stage, and Status (granular like In Use, In Maintenance) stored in life_cycle_stage_status. The life_cycle_mapping table maps legacy status values to CSDM lifecycle pairs. life_cycle_object determines available statuses by CI type."
      },
      {
        id: "cq_23",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which tool best supports building a complex query that returns servers with a path to their business services and owning groups?",
        options: [
          "Schema map",
          "List view with dot-walking",
          "CMDB Query Builder",
          "Report Designer ‘Table’",
        ],
        correct: [2],
        explanation: "The correct answer is: CMDB Query Builder. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_24",
        domain: "Insight – Query & Visualization",
        type: "single",
        question: "Unified Map is primarily used for…",
        options: [
          "Visualization of a CI and its related CIs",
          "Configuring identifiers",
          "Creating transform maps",
          "Editing class hierarchy",
        ],
        correct: [0],
        explanation: "The correct answer is: Visualization of a CI and its related CIs. CMDB Query Builder creates complex queries across CI classes and relationships. NLQ (Natural Language Query) allows querying in plain English. Unified Map/Dependency Views visualize CI relationships and service compositions. CMDB Workspace provides centralized management with tabs for CMDB 360, Insights, and Management."
      },
      {
        id: "cq_25",
        domain: "General CIS-DF",
        type: "multiple",
        question: "Which two outcomes rely on CMDB insight across products? (Select 2)",
        options: [
          "Change risk calculation based on blast radius",
          "Branding the portal",
          "Email routing rules",
          "SAM reclaim rights based on utilization",
        ],
        correct: [0],
        explanation: "The correct answer is: Change risk calculation based on blast radius. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_26",
        domain: "Insight – Query & Visualization",
        type: "single",
        question: "Natural Language Query over CMDB Saved Queries enables what?",
        options: [
          "Voice-to-text incident creation",
          "Ad-hoc, plain-English retrieval of saved graph queries",
          "Regex validation of attributes",
          "Scheduling of Discovery",
        ],
        correct: [1],
        explanation: "The correct answer is: Ad-hoc, plain-English retrieval of saved graph queries. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_27",
        domain: "General CIS-DF",
        type: "single",
        question: "Which visualization would you use to explain the impact path from a failed database to user-facing services?",
        options: [
          "Dependency view map from the DB CI",
          "Schema map of cmdb_ci_appl",
          "Service Catalog taxonomy",
          "Incident trend chart",
        ],
        correct: [0],
        explanation: "The correct answer is: Dependency view map from the DB CI. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_28",
        domain: "General CIS-DF",
        type: "single",
        question: "Which CMDB Foundation Dashboard value helps prioritize clean-up work?",
        options: [
          "Average MTTR CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 5/85",
          "Number of MID Servers",
          "Count of change requests",
          "Playbook guidance linked to specific indicators",
        ],
        correct: [3],
        explanation: "The correct answer is: Playbook guidance linked to specific indicators. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_29",
        domain: "General CIS-DF",
        type: "multiple",
        question: "Which two are valid ways to build out complex relationship paths in a query? (Select 2)",
        options: [
          "Use ‘contains’ operators on text attributes",
          "Traverse upstream and downstream relationships",
          "Filter by relationship type and direction",
          "Export to CSV and join in Excel",
        ],
        correct: [1],
        explanation: "The correct answer is: Traverse upstream and downstream relationships. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_30",
        domain: "General CIS-DF",
        type: "single",
        question: "Which report best demonstrates improved coverage over time?",
        options: [
          "Stacked bar of incidents by category",
          "Pie chart of CI counts by class",
          "Time-series of discovered vs. expected CIs per class",
          "List of orphan CIs",
        ],
        correct: [2],
        explanation: "The correct answer is: Time-series of discovered vs. expected CIs per class. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_31",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which scenario requires Service Graph Connector Central over raw import sets?",
        options: [
          "Importing devices with IRE-ready mappings and update semantics",
          "Loading a one-time vendor spreadsheet",
          "Bringing in lab test data to a custom table",
          "Updating two reference choices",
        ],
        correct: [0],
        explanation: "The correct answer is: Importing devices with IRE-ready mappings and update semantics. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "cq_32",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "You need to represent Docker hosts and their Linux distribution details. Where should OS attributes live to maximize reuse across subclasses?",
        options: [
          "On an Asset table record and synced one-way",
          "On cmdb_ci_docker_host (child) only",
          "On cmdb_ci_computer (parent), inheritable by child classes",
          "On cmdb_ci (root), duplicated to all descendants",
        ],
        correct: [2],
        explanation: "The correct answer is: On cmdb_ci_computer (parent), inheritable by child classes. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_33",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which IRE capability prevents duplicate CIs when importing from multi- ple authoritative sources?",
        options: [
          "CI Class Manager ‘Lock class’ feature",
          "MID Server selection rules",
          "Discovery schedule concurrency control CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 6/85",
          "Identification rules with reconciliation precedence",
        ],
        correct: [3],
        explanation: "The correct answer is: Identification rules with reconciliation precedence. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_34",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "When should you configure a multi-source CMDB (CMDB 360) view for stakeholders?",
        options: [
          "Only in non-production to reduce performance impact",
          "Only when Discovery is not licensed",
          "For stakeholder 360° view with source + quality badges",
          "When the class has no identifiers",
        ],
        correct: [2],
        explanation: "The correct answer is: For stakeholder 360° view with source + quality badges. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_35",
        domain: "General CIS-DF",
        type: "single",
        question: "What is the safest way to introduce a new relationship type needed by several classes?",
        options: [
          "Model with a string attribute instead of relationships",
          "Add a bespoke type per pair of classes to keep semantics local",
          "Use an OOTB type if it fits; otherwise, add one new central type",
          "Avoid relationships; rely on Query Builder joins",
        ],
        correct: [0],
        explanation: "The correct answer is: Model with a string attribute instead of relationships. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_36",
        domain: "General CIS-DF",
        type: "single",
        question: "Where is the best place to store ‘Managed by group’ for servers?",
        options: [
          "As a non-discoverable attribute on the server CI class",
          "As a discoverable attribute via Discovery probes",
          "On the asset only and let users infer",
          "On the user (sys_user) record as a reference back",
        ],
        correct: [0],
        explanation: "The correct answer is: As a non-discoverable attribute on the server CI class. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_37",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "What’s the principal class for a production Oracle database instance used by a payment app?",
        options: [
          "cmdb_ci_database",
          "cmdb_ci_appl",
          "cmdb_ci_service_auto",
          "cmdb_ci_service",
        ],
        correct: [1],
        explanation: "The correct answer is: cmdb_ci_appl. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_38",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "You must reclassify 500 VMs from ‘Server’ to ‘Linux Server’. Which ap- proach is most controlled?",
        options: [
          "Use CI Class Manager reclassification with health guards",
          "Delete and recreate as Linux Server with import",
          "Bulk update the ‘sys_class_name’ via list",
          "Map a transform to overwrite class on load without testing",
        ],
        correct: [0],
        explanation: "The correct answer is: Use CI Class Manager reclassification with health guards. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_39",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which statement about Business Application vs Application Service is correct?",
        options: [
          "Business Application is portfolio inventory; Application Service is an op- erational CI instance",
          "Both are operational CIs used in Incident/Change",
          "Application Service holds meta-data; Business Application is discoverable bits",
          "Business Application should be created per environment (e.g., Dev/Prod)",
        ],
        correct: [0],
        explanation: "The correct answer is: Business Application is portfolio inventory; Application Service is an op- erational CI instance. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_40",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "A schema map shows a child class with many added attributes that are identical to the parent. What is the likely anti-pattern?",
        options: [
          "Use of dynamic CI groups",
          "Missing identifier rules",
          "Improper relationship cardinality",
          "Attributes defined at too deep a level causing duplication",
        ],
        correct: [3],
        explanation: "The correct answer is: Attributes defined at too deep a level causing duplication. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_41",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "Which attribute set is most critical to define as ‘required’ for CMDB Health completeness on server CIs?",
        options: [
          "Lifecycle stage/status, location, assignment/support groups",
          "Monitor name and runbook wiki link",
          "Warranty expiry and rack unit height",
          "Change approver and business owner email",
        ],
        correct: [0],
        explanation: "The correct answer is: Lifecycle stage/status, location, assignment/support groups. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "cq_42",
        domain: "General CIS-DF",
        type: "single",
        question: "Which ingestion method best suits a monthly HR location file that must create referenced locations before CIs load?",
        options: [
          "Discovery schedule with CSV probe",
          "Direct import set with onCreate script only",
          "IH ETL with staged loads and reference creation",
          "Service Mapping with tag-based entry points",
        ],
        correct: [2],
        explanation: "The correct answer is: IH ETL with staged loads and reference creation. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_43",
        domain: "Ingest – Discovery",
        type: "single",
        question: "What is the recommended sequence when merging SCCM and Discovery for computers?",
        options: [
          "Load SCCM first, then disable Discovery for computers",
          "Establish IRE identifiers, set source precedence, then load both",
          "Run Discovery first to lock the class, then import SCCM",
          "Create two CI classes to avoid collisions",
        ],
        correct: [0],
        explanation: "The correct answer is: Load SCCM first, then disable Discovery for computers. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "cq_44",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which two capabilities directly reduce duplicate CIs during ingestion? (Se- lect 2)",
        options: [
          "Mid Server load balancing",
          "Timed imports during ofl-hours",
          "IRE reconciliation precedence",
          "Strong identifiers (e.g., serial+FQDN)",
        ],
        correct: [2],
        explanation: "The correct answer is: IRE reconciliation precedence. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_45",
        domain: "General CIS-DF",
        type: "single",
        question: "You must populate ‘Managed by group’ on 20k servers from a CSV. Which approach minimizes technical debt?",
        options: [
          "Hard code the value in a business rule on insert",
          "Add a custom probe to Discovery to guess groups",
          "Create a free-text field and let agents type it during incidents",
          "Use Data Manager with a certification policy",
        ],
        correct: [3],
        explanation: "The correct answer is: Use Data Manager with a certification policy. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_46",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "In CI Class Manager, which action most directly reduces downstream technical debt when introducing a new CI specialization?",
        options: [
          "Extend a baseline class and inherit attributes",
          "Create a parallel custom base class for the specialization",
          "Clone an existing child class and delete unused attributes",
          "Attach custom fields directly on cmdb_ci",
        ],
        correct: [0],
        explanation: "The correct answer is: Extend a baseline class and inherit attributes. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_47",
        domain: "General CIS-DF",
        type: "multiple",
        question: "You need to track SBOM/package data for application CIs. Which two ingestion patterns are aligned? (Select 2)",
        options: [
          "Service Graph connectors for observability/dev tools",
          "Dynamic CI Group imports",
          "Manual updates by service owners",
          "Application file inventory via Discovery patterns",
        ],
        correct: [0],
        explanation: "The correct answer is: Service Graph connectors for observability/dev tools. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_48",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Tag-based Service Mapping is appropriate when…",
        options: [
          "No one can provide service owners",
          "You lack any tagging standards",
          "You only have on-prem with no HTTP/S endpoints",
          "Cloud tags reliably denote entry points and ownership",
        ],
        correct: [3],
        explanation: "The correct answer is: Cloud tags reliably denote entry points and ownership. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "cq_49",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Agent Client Collector (ACC) adds which ingestion advantage over agent- less discovery? CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 9/85",
        options: [
          "No installation eflort",
          "Faster ping sweeps",
          "Software utilization metrics per endpoint",
          "Network topology mapping",
        ],
        correct: [2],
        explanation: "The correct answer is: Software utilization metrics per endpoint. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_50",
        domain: "General CIS-DF",
        type: "single",
        question: "What’s the safest way to delete stale CIs from a source system via multi- source reconciliation?",
        options: [
          "Rely on users to close incidents referencing them",
          "Delete directly from cmdb_ci via scheduled job",
          "Use Data Manager retirement policies",
          "Disable IRE to allow hard deletes",
        ],
        correct: [2],
        explanation: "The correct answer is: Use Data Manager retirement policies. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_51",
        domain: "General CIS-DF",
        type: "multiple",
        question: "To connect discoverable and non-discoverable data reliably, which two are key? (Select 2)",
        options: [
          "Choice lists localized per team",
          "Manual updates by Tier-1 agents",
          "Reference to foundational data (users, groups, locations)",
          "Consistent identifiers/keys across sources",
        ],
        correct: [2],
        explanation: "The correct answer is: Reference to foundational data (users, groups, locations). ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_52",
        domain: "General CIS-DF",
        type: "single",
        question: "Which import approach best prevents ‘class drift’ during bulk loads?",
        options: [
          "Let users reclassify post-load via list edit",
          "Allow IRE to infer sys_class_name from attributes and validate outcome",
          "Transform Map sets sys_class_name and validates allowed classes",
          "Temporarily disable class hierarchy enforcement during processing",
        ],
        correct: [0],
        explanation: "The correct answer is: Let users reclassify post-load via list edit. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_53",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "When should you prefer Import Sets + Transform Maps over Integra- tionHub ETL?",
        options: [
          "When native connectors exist in the Store",
          "When orchestrating multi-stage pipelines with dependencies",
          "For ad-hoc, one-time loads with simple transforms",
          "When you need reconciliation policies",
        ],
        correct: [2],
        explanation: "The correct answer is: For ad-hoc, one-time loads with simple transforms. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_54",
        domain: "ITSM Integration",
        type: "single",
        question: "You must enrich servers with ‘Support group’ from a CSV keyed by serial number. Which field should be the join key in the transform?",
        options: [
          "Location",
          "Display name CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 10/85",
          "Manufacturer",
          "Serial number",
        ],
        correct: [3],
        explanation: "The correct answer is: Serial number. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_55",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which discovery pattern choice best maps a three-tier web app for Appli- cation Services?",
        options: [
          "Horizontal discovery only on subnets",
          "Top-down mapping from entry URL to app/mid tiers and DB",
          "Manual creation of relationships on the Business Application",
          "Dependency View approximations from incidents",
        ],
        correct: [1],
        explanation: "The correct answer is: Top-down mapping from entry URL to app/mid tiers and DB. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "cq_56",
        domain: "General CIS-DF",
        type: "single",
        question: "Which metric is NOT one of the six core CMDB Health metrics?",
        options: [
          "Timeliness",
          "Correctness",
          "Approvals",
          "Completeness",
        ],
        correct: [2],
        explanation: "The correct answer is: Approvals. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_57",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which dashboard primarily helps identify missing required attributes across classes?",
        options: [
          "CMDB Health Dashboard",
          "CMDB and CSDM Data Foundations Dashboard",
          "Unified Map",
          "Query Builder",
        ],
        correct: [0],
        explanation: "The correct answer is: CMDB Health Dashboard. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_58",
        domain: "Ingest – IRE & Integration",
        type: "multiple",
        question: "Which two actions directly reduce duplication in the CMDB? (Select 2)",
        options: [
          "Increase Discovery frequency",
          "Use the Duplicate CI Remediator with templates",
          "Configure IRE identifiers properly",
          "Enable CI autofill on forms",
        ],
        correct: [1],
        explanation: "The correct answer is: Use the Duplicate CI Remediator with templates. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_59",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "What governance artifact defines who owns data quality for each class?",
        options: [
          "CAB calendar",
          "Incident priority matrix",
          "RACI",
          "Service catalog taxonomy",
        ],
        correct: [2],
        explanation: "The correct answer is: RACI. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_60",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which role is responsible for overall CMDB strategy and policy? CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 11/85",
        options: [
          "Problem Manager",
          "Change Manager",
          "Service Desk Manager",
          "Configuration Manager",
        ],
        correct: [3],
        explanation: "The correct answer is: Configuration Manager. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_61",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "Which metric set belongs to the Correctness scorecard?",
        options: [
          "Duplicates, Orphans, Staleness",
          "Required, Recommended",
          "Audit pass rate only",
          "Compliance exceptions only",
        ],
        correct: [0],
        explanation: "The correct answer is: Duplicates, Orphans, Staleness. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "cq_62",
        domain: "ITSM Integration",
        type: "single",
        question: "Which query would find servers missing a Support group?",
        options: [
          "De-dup template",
          "Query Builder with filter Support group is empty",
          "Discovery IP scan",
          "Unified Map path search",
        ],
        correct: [1],
        explanation: "The correct answer is: Query Builder with filter Support group is empty. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_63",
        domain: "General CIS-DF",
        type: "single",
        question: "To auto-populate L2 relationships for services discovered in cloud tags, you would use…",
        options: [
          "CMDB Data Manager",
          "Tag-based Service Mapping",
          "CMDB Health inclusion rules",
          "Duplicate CI Remediator",
        ],
        correct: [1],
        explanation: "The correct answer is: Tag-based Service Mapping. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_64",
        domain: "General CIS-DF",
        type: "single",
        question: "Which action reduces orphan CIs over time?",
        options: [
          "Disable reconciliation",
          "Delete all unknown CIs",
          "Improve Service Mapping coverage",
          "Lower staleness threshold",
        ],
        correct: [2],
        explanation: "The correct answer is: Improve Service Mapping coverage. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_65",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "Which dashboard provides playbooks to remediate data issues quickly?",
        options: [
          "Service Portfolio",
          "Change Calendar",
          "CMDB & CSDM Data Foundations",
          "Incident Overview",
        ],
        correct: [2],
        explanation: "The correct answer is: CMDB & CSDM Data Foundations. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_66",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "What is the main benefit of Service Graph Connectors? CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 12/85",
        options: [
          "Out-of-box integrations to 3rd-party sources",
          "Incremental transforms in Update Sets",
          "Visual dependency maps",
          "Managing CMDB Health KPIs",
        ],
        correct: [0],
        explanation: "The correct answer is: Out-of-box integrations to 3rd-party sources. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_67",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "Which statement about custom CI attributes is TRUE?",
        options: [
          "They should be justified by concrete use cases and health KPIs",
          "They require Discovery credentials",
          "They are ignored by IRE",
          "They must be added on the base CMDB table",
        ],
        correct: [0],
        explanation: "The correct answer is: They should be justified by concrete use cases and health KPIs. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_68",
        domain: "General CIS-DF",
        type: "single",
        question: "Tag-based and ML-powered mapping are capabilities of…",
        options: [
          "Service Mapping",
          "Discovery",
          "CMDB Health",
          "Unified Map",
        ],
        correct: [0],
        explanation: "The correct answer is: Service Mapping. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_69",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which is a key benefit of adopting CSDM?",
        options: [
          "Unlimited custom tables",
          "Less need for governance",
          "Skipping discovery forever",
          "Standardized service modeling across products",
        ],
        correct: [3],
        explanation: "The correct answer is: Standardized service modeling across products. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_70",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "Non-discoverable attributes like support group should be populated…",
        options: [
          "Never",
          "Only by Discovery",
          "As a post-ingest enrichment step",
          "Only during audits",
        ],
        correct: [2],
        explanation: "The correct answer is: As a post-ingest enrichment step. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_71",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which KPI detects records with missing required or recommended fields?",
        options: [
          "Correctness",
          "Cost",
          "Compliance",
          "Completeness",
        ],
        correct: [3],
        explanation: "The correct answer is: Completeness. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_72",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which capability of CMDB 360/multi-source CMDB is most valuable dur- ing a data conict investigation? CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 13/85",
        options: [
          "Creating service maps",
          "Visual comparison of attribute values from multiple data sources",
          "Generating discovery schedules",
          "Exporting CSVs of all tables",
        ],
        correct: [0],
        explanation: "The correct answer is: Creating service maps. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_73",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "What business outcome does dependency mapping most directly enable?",
        options: [
          "Password resets",
          "Faster SLA creation",
          "Change impact analysis",
          "User onboarding",
        ],
        correct: [2],
        explanation: "The correct answer is: Change impact analysis. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_74",
        domain: "General CIS-DF",
        type: "single",
        question: "To avoid technical debt during ingestion…",
        options: [
          "Create custom base classes",
          "Bypass the IRE",
          "Normalize to OOB classes and use IRE",
          "Disable reconciliation",
        ],
        correct: [2],
        explanation: "The correct answer is: Normalize to OOB classes and use IRE. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_75",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "What does the Duplicate CI Remediation Wizard help you do?",
        options: [
          "Change reconciliation priorities",
          "Schedule discovery probes",
          "Create new classes",
          "Manually merge or delete duplicate CI records",
        ],
        correct: [3],
        explanation: "The correct answer is: Manually merge or delete duplicate CI records. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_76",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "How does IRE prevent duplicates at insert time?",
        options: [
          "By running identification rules before insert",
          "By ACLs",
          "By staleness audits",
          "By Unified Map constraints",
        ],
        correct: [0],
        explanation: "The correct answer is: By running identification rules before insert. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_77",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "Who typically owns CMDB governance and policies?",
        options: [
          "Request Fulfillment Manager",
          "End User",
          "CMDB Manager/Administrator",
          "Service Desk Agent",
        ],
        correct: [2],
        explanation: "The correct answer is: CMDB Manager/Administrator. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_78",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which CSDM domain captures and assesses new ideas against strategy? CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 14/85",
        options: [
          "Ideation & Strategy",
          "Build & Integration",
          "Design & Planning",
          "Service Delivery",
        ],
        correct: [0],
        explanation: "The correct answer is: Ideation & Strategy. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_79",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "Which workspace centralizes CMDB Health, Data Manager, and remedi- ation tasks?",
        options: [
          "App Engine Studio",
          "Change Workspace",
          "Incident Workspace",
          "CMDB Workspace",
        ],
        correct: [3],
        explanation: "The correct answer is: CMDB Workspace. CMDB Data Manager automates CI lifecycle governance through policies: Attestation (confirm CI still exists), Data Certification (validate specific attribute values), Archive (move stale CIs), and Retirement (end-of-life CIs). Policies generate tasks assigned to class owners or designated groups. The CI Class Manager designates group ownership."
      },
      {
        id: "cq_80",
        domain: "General CIS-DF",
        type: "single",
        question: "What is the BEST way to prevent low-priority sources from overwriting trusted data?",
        options: [
          "Use Unified Map filters",
          "Shorten staleness thresholds",
          "Configure reconciliation definitions with attribute precedence",
          "Run De-dup Wizard daily",
        ],
        correct: [2],
        explanation: "The correct answer is: Configure reconciliation definitions with attribute precedence. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_81",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "You need a new CI class for a proprietary appliance. What is the leading practice?",
        options: [
          "Create a brand-new top table",
          "Use a dynamic CI group instead",
          "Store it as a Business Application",
          "Extend the closest OOB class and use IRE",
        ],
        correct: [3],
        explanation: "The correct answer is: Extend the closest OOB class and use IRE. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_82",
        domain: "General CIS-DF",
        type: "single",
        question: "Which rules decide whether incoming data updates an existing CI or in- serts a new one?",
        options: [
          "Transform maps",
          "Identification rules",
          "ACL rules",
          "Update sets",
        ],
        correct: [1],
        explanation: "The correct answer is: Identification rules. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_83",
        domain: "Ingest – Discovery",
        type: "single",
        question: "ACC adds unique value by collecting…",
        options: [
          "Only network routes",
          "Only virtual topology",
          "Only discovery schedules",
          "Software usage and real-time endpoint config CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 15/85",
        ],
        correct: [3],
        explanation: "The correct answer is: Software usage and real-time endpoint config CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 15/85. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "cq_84",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "Which action protects attribute truth from low-quality sources?",
        options: [
          "Incident SLAs",
          "Discovery credentials",
          "Reconciliation rules per attribute",
          "Unified Map filters",
        ],
        correct: [2],
        explanation: "The correct answer is: Reconciliation rules per attribute. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "cq_85",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Saved queries from CMDB 360 can be used to…",
        options: [
          "Create ACLs",
          "Build custom reports and filters",
          "Change identifiers",
          "Schedule Discovery",
        ],
        correct: [1],
        explanation: "The correct answer is: Build custom reports and filters. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_86",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "You need to expose a new attribute to IRE matching for a child class. What should you configure?",
        options: [
          "A reconciliation job",
          "An identification rule entry for that class",
          "A duplicate remediation template",
          "A health inclusion rule",
        ],
        correct: [1],
        explanation: "The correct answer is: An identification rule entry for that class. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_87",
        domain: "General CIS-DF",
        type: "single",
        question: "Which view helps validate whether recommended fields are populated?",
        options: [
          "Compliance exceptions",
          "Unified Map",
          "Correctness scorecards",
          "Completeness scorecards",
        ],
        correct: [3],
        explanation: "The correct answer is: Completeness scorecards. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_88",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which is a risk of bypassing IRE during bulk loads?",
        options: [
          "Inaccurate incident SLAs",
          "Broken ACLs",
          "Creating duplicate CIs",
          "Slower UI rendering",
        ],
        correct: [2],
        explanation: "The correct answer is: Creating duplicate CIs. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_89",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Business Service Oflerings live in…",
        options: [
          "Design & Planning",
          "Foundation",
          "Service Delivery",
          "Service Consumption CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 16/85",
        ],
        correct: [3],
        explanation: "The correct answer is: Service Consumption CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 16/85. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_90",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which product discovers devices agentlessly using IP ranges, probes and sensors?",
        options: [
          "Agent Client Collector (ACC)",
          "Service Mapping",
          "ServiceNow Discovery",
          "IntegrationHub ETL",
        ],
        correct: [2],
        explanation: "The correct answer is: ServiceNow Discovery. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "cq_91",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which capability would you use to show a director a service map during a major incident?",
        options: [
          "Dependency view (Unified Map)",
          "De-dup Wizard",
          "Transform Map",
          "Health Inclusion Rules",
        ],
        correct: [0],
        explanation: "The correct answer is: Dependency view (Unified Map). The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "cq_92",
        domain: "Insight – Query & Visualization",
        type: "single",
        question: "Which Query Builder feature ensures you don’t lose CIs that lack one of the optional relationships in a path?",
        options: [
          "Outer relationship hops",
          "Strict inner joins only",
          "Regex filters",
          "Saved report schedules",
        ],
        correct: [0],
        explanation: "The correct answer is: Outer relationship hops. CMDB Query Builder creates complex queries across CI classes and relationships. NLQ (Natural Language Query) allows querying in plain English. Unified Map/Dependency Views visualize CI relationships and service compositions. CMDB Workspace provides centralized management with tabs for CMDB 360, Insights, and Management."
      },
      {
        id: "cq_93",
        domain: "General CIS-DF",
        type: "multiple",
        question: "Which two are appropriate consumers of CMDB insights for proactive ops? (Select 2)",
        options: [
          "Event Management correlation rules",
          "Change collision detection",
          "Portal theme engine",
          "Outbound email templating",
        ],
        correct: [0],
        explanation: "The correct answer is: Event Management correlation rules. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_94",
        domain: "General CIS-DF",
        type: "single",
        question: "What’s the best way to share a reusable complex graph filter with analysts?",
        options: [
          "Email the JSON",
          "Send a screenshot",
          "Save it as a CMDB Saved Query and share via role",
          "Paste into a wiki",
        ],
        correct: [2],
        explanation: "The correct answer is: Save it as a CMDB Saved Query and share via role. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_95",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which insight helps IRM/GRC align risk to business impact? CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 17/85",
        options: [
          "Number of MID Servers",
          "Counting ACLs on cmdb_ci",
          "Mapping technology CIs to Business Services",
          "Average number of attributes per class",
        ],
        correct: [2],
        explanation: "The correct answer is: Mapping technology CIs to Business Services. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_96",
        domain: "General CIS-DF",
        type: "single",
        question: "You need a one-click overview of a CI’s source systems and quality badges. What feature do you open?",
        options: [
          "Discovery Status Form Related Links: ‘Show XML’",
          "Incident module ‘View CI’",
          "CMDB 360/multi-source CMDB view",
        ],
        correct: [2],
        explanation: "The correct answer is: CMDB 360/multi-source CMDB view. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_97",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "Which artifact documents measurable improvements when teams follow Playbooks?",
        options: [
          "Foundations Dashboard",
          "Change templates",
          "Problem tasks",
          "Wiki pages",
        ],
        correct: [0],
        explanation: "The correct answer is: Foundations Dashboard. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_98",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which statement aligns with CSDM guidance on services?",
        options: [
          "Business Service should be a hierarchy of multiple layers",
          "Business and Technology Services are single-level service types used oper- ationally",
          "Application Service is not an operational Configuration Item",
          "Business Application is used in Incident and Change Management",
        ],
        correct: [0],
        explanation: "The correct answer is: Business Service should be a hierarchy of multiple layers. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_99",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "How should environments be modeled per CSDM?",
        options: [
          "Use one Application Service with a string field for environment",
          "Create separate Business Applications per environment; keep one Appli- cation Service",
          "Put environments only on assets",
          "Create separate Application Services per environment; keep one Business Application",
        ],
        correct: [0],
        explanation: "The correct answer is: Use one Application Service with a string field for environment. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_100",
        domain: "CSDM & Lifecycle",
        type: "multiple",
        question: "Which two choices reect conformant table usage per CSDM? (Select 2)",
        options: [
          "Store Business Applications in cmdb_ci_service",
          "Use cmdb_ci_service_auto for Application Services CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 18/85",
          "Represent Business Services in cmdb_ci_service",
          "Represent apps in alm_asset only",
        ],
        correct: [1],
        explanation: "The correct answer is: Use cmdb_ci_service_auto for Application Services CMDB and CSDM Quiz Questions & Answers | PDF | Databases | Inheritance (Object Oriented Programming) 18/85. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_101",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "What’s the CSDM-aligned way to relate Application Service to Business Service?",
        options: [
          "Only via tags, not relationships",
          "Make Business Service a child of Application Service",
          "Relate Application Service as ‘Depends on’ for the Business Service",
          "Relate Business Application directly to servers only",
        ],
        correct: [0],
        explanation: "The correct answer is: Only via tags, not relationships. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "cq_102",
        domain: "General CIS-DF",
        type: "single",
        question: "Which domain would hold Teams and Owners referenced by services?",
        options: [
          "Service Delivery",
          "Foundation",
          "Build and Integrate",
          "Service Consumption",
        ],
        correct: [1],
        explanation: "The correct answer is: Foundation. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_103",
        domain: "General CIS-DF",
        type: "single",
        question: "A microservice platform with dozens of independent services should be represented as…",
        options: [
          "Multiple Application Services, possibly hierarchical per entry points",
          "One Business Service with no relationships",
          "One Application record with many attributes",
          "Only assets, not CIs",
        ],
        correct: [0],
        explanation: "The correct answer is: Multiple Application Services, possibly hierarchical per entry points. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "cq_104",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which two consequences often occur when not following CSDM? (Select 2)",
        options: [
          "Less technical debt",
          "Reduced ability to report at service level",
          "Faster upgrades",
          "Incompatibility with new products",
        ],
        correct: [1],
        explanation: "The correct answer is: Reduced ability to report at service level. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      }
    ]
  }
,
  "dumpsbee-itfreedumps": {
    name: "DumpsBee & ITFreeDumps (34 Questions)",
    questions: [
      {
        id: "dbit_1",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which table stores the granular, detailed states of a Configuration Item (such as In Use, In Maintenance, Pending Disposal, or Sold) that provide specific context within a broader lifecycle phase? [it was drag and drop]",
        options: [
          "life_cycle_stage_status",
          "life_cycle_mapping",
          "life_cycle_stage",
          "lifecycle_status",
        ],
        correct: [0],
        explanation: "ServiceNow utilizes a two-tier hierarchy to track the existence of a CI: 1. Stage (High-Level Phase): Stored in life_cycle_stage. Examples include Operational or End of Life. 2. Status (Granular State): Stored in life_cycle_stage_status. Examples include In Use, In Maintenance, or Retired. Analogy: Think of the CI Lifecycle like tracking a package: • The Stage is the high-level location (e.g., \"In Transit\" or \"Delivered\"). • The Status is the granular detail within that location (e.g., \"In Trans"
      },
      {
        id: "dbit_2",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "The HR department has a centralized support process called \"Employee Benefits Support.\" They define two specific service tiers for this process: a \"Standard Support\" commitment (response within 4 hours, 5-day week) and a \"Premium Support\" commitment (response within 1 hour, 7-day week). Which CSDM element is the specific record that defines the Premium Support commitment, including its specific response time and availability?",
        options: [
          "Business Application",
          "Service Offering",
          "Business Service",
          "Technical Service Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 4/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 5/92",
        ],
        correct: [1],
        explanation: "A Service Offering (often linked to a Business Service) is the specific, defined level of service that consumers can choose to consume. It includes the specific, measurable parameters like SLAs, cost structures, and availability. In this scenario, \"Employee Benefits Support\" is the general Business Service. \"Premium Support\" is the specific commitment or tier that defines the detailed terms of consumption, making it the Service Offering. Why the other options are incorrect: (Business Service): T"
      },
      {
        id: "dbit_3",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "Which core process is NOT handled by the CMDB Data Manager and must instead be addressed by separate governance features like the CMDB Health Correctness Scorecard or the Duplicate CI Remediator wizard?",
        options: [
          "Certification",
          "Retire",
          "Attest",
          "Archive",
          "De-duplication Option F : Delete",
        ],
        correct: [4],
        explanation: "Explanation What CMDB Data Manager Handles: The CMDB Data Manager is an automation framework designed to handle the lifecycle of Configuration Items (CIs). It specifically includes policy types for: Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 6/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 7/92 Retire: Setting CIs to a retired state. Archive: Moving data to archive tables. Delete: Permanently removing o"
      },
      {
        id: "dbit_4",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A CMDB Analyst needs to continuously identify data gaps in the CMDB structure by finding all Business Applications that are not currently related to any Application Service (i.e., they are not deployed). The analyst needs the result set to be automatically generated and saved weekly for review by the CMDB governance board. Which CMDB Workspace feature is best suited for building and automating this complex, relationship-based analysis?",
        options: [
          "CMDB Query Builder scheduled reports.",
          "CI Class Manager Reconciliation Rules.",
          "CMDB Data Manager policies.",
          "Duplicate CI Remediator wizard.",
        ],
        correct: [0],
        explanation: "The scenario requires a feature that can perform a complex, relationship-based query (finding CIs lacking a specific relationship) and then automate the delivery of the results on a scheduled basis (weekly report to the governance board) [Query]. The CMDB Query Builder is the tool designed specifically for this purpose. 1. Complex Relationship Query: The CMDB Query Builder is a tool designed to create and manage complex queries against CMDB and non-CMDB tables. It allows users to visually constr"
      },
      {
        id: "dbit_5",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A CMDB administrator recently set the global system property glide.class.downgrade.enabled to false. The administrator runs Discovery against a specific server. The IRE identifies that the server exists in the CMDB as a Windows Server CI, but the incoming payload suggests it should be reclassified to the generic Server class (a class downgrade). What is the resulting action in the system, and why?",
        options: [
          "The CI is automatically moved to the Server class, but a log entry is created.",
          "The IRE stops processing the payload, and the CI remains untouched, without any task generated.",
          "A Reclassification Task is generated, allowing the administrator to manually approve or reject the downgrade.",
          "The CI is automatically deleted from the Windows Server class.",
        ],
        correct: [2],
        explanation: "The system property glide.class.downgrade.enabled acts as a governance control over CI reclassification. Default Behavior (Property = true): The Identification and Reconciliation Engine (IRE) automatically moves the CI to the less specific Server class. Administrator's Configuration (Property = false): The administrator has explicitly blocked this automatic action. When the IRE encounters a required downgrade, it respects the property setting and instead performs the following action: It blocks"
      },
      {
        id: "dbit_6",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "When utilizing the Duplicate CI Remediator wizard to resolve duplication tasks, the system provides recommendations to help the administrator select the Main CI (Master CI) to retain. Which field is updated on the discarded duplicate CI record to indicate the CI that was chosen as the original master record?",
        options: [
          "Duplicate Of",
          "Last Updated",
          "Operational Status",
          "Discovery Source (set to 'duplicate')",
        ],
        correct: [0],
        explanation: "Duplicate Of Explanation The Mechanism: When you use the Duplicate CI Remediator wizard, you are asked to choose a \"Master\" CI (the one to keep) and a \"Duplicate\" CI (the one to resolve). The Audit Trail: If you choose to Retire (rather than Delete) the duplicate record, the system needs a way to link the old, bad record to the correct, good record. The Field: It uses the Duplicate Of [duplicate_of] field on the duplicate CI record. This is a Reference field that gets populated with the sys_"
      },
      {
        id: "dbit_7",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Question: The Windows Server class has two reconciliation rules configured for the RAM (MB) attribute: Static Reconciliation Rule: Prioritizes SCCM (Priority 100) over all other sources. Dynamic Reconciliation Rule: Set to Largest Value. An incoming payload from ServiceNow Discovery reports RAM as 8192 MB, while the SCCM data reports 4096 MB. The CI record updates to 8192 MB (ServiceNow’s value), despite the Static Rule prioritizing SCCM. What is the most likely cause of this behavior?",
        options: [
          "The Static Reconciliation Rule was configured incorrectly and should have priority 200.",
          "The Dynamic Reconciliation Rule (Largest Value) takes precedence over the Static Reconciliation Rule, overriding the priority set for SCCM.",
          "The glide.identification_engine.multisource_enabled property is set to false.",
          "The CI was last updated by ServiceNow Discovery, causing the \"Last Update Wins\" principle to apply.",
        ],
        correct: [1],
        explanation: "When both a Static Reconciliation Rule and a Dynamic Reconciliation Rule are configured for the same Configuration Item (CI) attribute, the dynamic reconciliation rule takes precedence. The Dynamic Rule was configured as \"Largest Value\" for the RAM (MB) field. This rule directs the Identification and Reconciliation Engine (IRE) to select the greatest value present in the Multisource CMDB (8192 MB from ServiceNow Discovery) regardless of which data source (SCCM or ServiceNow) reported it or what"
      },
      {
        id: "dbit_8",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "After an external inventory source runs, the Identification and Reconciliation Engine (IRE) attempts to change an existing Windows Server CI to the generic Server CI class because essential Windows-specific attributes were lost or missing. What type of reclassification behavior is the IRE attempting to execute?",
        options: [
          "Downgrade",
          "Switch",
          "Upgrade",
        ],
        correct: [0],
        explanation: "The type of reclassification behavior the Identification and Reconciliation Engine (IRE) is attempting to execute is a Downgrade. Overall Explanation: CI reclassification occurs when a CI is moved from one class to another. In this scenario: The existing CI is in the Windows Server [cmdb_ci_win_server] class. The IRE attempts to move it to the Server [cmdb_ci_server] class. The Windows Server class is a child or extended class of the Server class, meaning the Windows Server is higher in the c"
      },
      {
        id: "dbit_9",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Reconciliation rules are configured to control which of the following?",
        options: [
          "Inserts of a CI",
          "Deletion of a CI",
          "Updates to a CI",
          "Reading of a CI",
        ],
        correct: [2],
        explanation: "Reconciliation rules are configured primarily to control Updates to a CI. The Reconciliation process is part of the overall Identification and Reconciliation Engine (IRE) flow and happens after the identification process determines a CI match. Reconciliation rules specify which data sources are authorized to update a CI class or set of attributes and help ensure data integrity by defining priority among multiple discovery sources to avoid conflicts. Why the other options are incorrect: Inserts"
      },
      {
        id: "dbit_10",
        domain: "CSDM & Lifecycle",
        type: "multiple",
        question: "Aligning to the Common Service Data Model (CSDM) allows for auto-population of the assignment group field on new incident and change request records. Which of the following are true when creating a new Incident or Change Request in ServiceNow?",
        options: [
          "Managed by group on the selected CI auto-populates the assignment group field on the incident form.",
          "Change group on the selected CI auto-populates the assignment group field on the change request form.",
          "Support group on the selected CI auto-populates the assignment group field on the incident form.",
          "Approval group on the selected CI auto-populates the assignment group field on the change request form.",
        ],
        correct: [1, 2],
        explanation: "The correct statements regarding the auto-population of the Assignment Group field on Incident and Change Request records when aligning with the Common Service Data Model (CSDM) are: Change group on the selected CI auto-populates the assignment group field on the change request form. Support group on the selected CI auto-populates the assignment group field on the incident form. Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 22/92 Exam CIS-DF Questions &"
      },
      {
        id: "dbit_11",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "The CMDB and CSDM Data Foundations Dashboards are acquired from the ServiceNow Store. Which statement highlights the key difference in configurability between the Data Foundations Dashboards and the CMDB Health Dashboard?",
        options: [
          "The Data Foundations Dashboards are part of the base instance, while CMDB Health requires a store application.",
          "The Data Foundations Dashboards come with fixed, non-customizable metrics, whereas the CMDB Health Dashboard allows for flexible metric customization and filtering. Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 24/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 25/92",
          "The Data Foundations Dashboards are suitable for internal audiences only.",
          "The Data Foundations Dashboards calculate Correctness, Completeness, and Compliance scores, while CMDB Health only shows Audit results.",
        ],
        correct: [1],
        explanation: "The Data Foundations Dashboards come with fixed, non-customizable metrics, whereas the CMDB Health Dashboard allows for flexible metric customization and filtering. Explanation CMDB Health Dashboard: This tool is designed for Operational Hygiene. It is highly customizable. You define what \"Healthy\" means for your organization by configuring: Inclusion Rules: (e.g., \"Only scan Windows Servers in New York\"). Thresholds: (e.g., \"A CI is Stale after 45 days\" vs. 90 days). Weighted Scoring: You can"
      },
      {
        id: "dbit_12",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 26/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 27/92 Which of the following describes the key benefit of leveraging Dynamic Reconciliation Rules over Static Reconciliation Rules?",
        options: [
          "Dynamic rules leverage raw data stored in the Multisource CMDB to determine the best value based on criteria like Largest Value or Most Reported.",
          "Dynamic rules can be configured using the IRE API via an onBefore script.",
          "Dynamic rules rely solely on the data source priority (e.g., ServiceNow Priority 100).",
          "Dynamic rules only apply to non-discoverable attributes like Support Group.",
        ],
        correct: [0],
        explanation: "The key benefit of leveraging Dynamic Reconciliation Rules over Static Reconciliation Rules is that dynamic rules leverage raw data stored in the Multisource CMDB to determine the best value based on criteria like Largest Value or Most Reported. Explanation Static Reconciliation Rules define which discovery sources are authorized to update Configuration Item (CI) attributes based primarily on priority set by the administrator (e.g., Priority 100 for a higher-priority source). If a lower-priority"
      },
      {
        id: "dbit_13",
        domain: "Govern – Health & Dashboard",
        type: "multiple",
        question: "You are configuring the CMDB Health Dashboard to assist the CI maintenance team. You need to set up automated or guided actions to fix data quality issues found during the health scans. Which of the following specific mechanisms are used by ServiceNow to execute these remediation actions?",
        options: [
          "Duplicate CI Remediator",
          "Workflow",
          "Scheduled Job",
          "Business Rule",
        ],
        correct: [0, 1],
        explanation: "Workflow Duplicate CI Remediator Explanation Workflow (Correct): In the CMDB Remediation Framework, when you create a Remediation Rule (e.g., to delete stale CIs), you link it to a Workflow. The system executes this workflow to perform the fix (e.g., retiring the CI) when the user clicks \"Remediate\" on the dashboard. Note: While Flow Designer is the modern standard, the legacy CMDB Health remediation features explicitly reference \"Workflow\" in the configuration. Duplicate CI Remediator (Correct"
      },
      {
        id: "dbit_14",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A multinational healthcare provider is preparing for a HIPAA compliance audit. The Chief Privacy Officer (CPO) needs an immediate report of every Business Application in the portfolio that processes or transmits \"Patient Diagnosis Records.\" The CMDB team has already mapped all Application Services to their underlying Servers and Database Instances. However, the CPO argues that knowing where the data lives physically (e.g., ORACLE-DB-01) is insufficient; they need to track the specific content classification to determine which applications are in scope for the audit. To satisfy this requirement using the CSDM framework, you need to create a logical record representing \"Patient Diagnosis Records\" and associate it with the relevant Business Applications. Which specific CI class should be used to create this logical data record?",
        options: [
          "DB Catalog [cmdb_ci_db_catalog]",
          "Information Object [cmdb_ci_information_object]",
          "Data Domain [cmdb_ci_data_domain]",
          "Business Capability [cmdb_ci_business_capability]",
        ],
        correct: [1],
        explanation: "Information Object [cmdb_ci_information_object] Explanation The Information Object is the correct answer because it represents the logical definition of the data (e.g., \"Patient Diagnosis Records,\" \"Employee Salary Data\") rather than its physical storage location. The \"Why\": In this scenario, the organization needs to tag applications based on the content they handle. By defining \"Patient Diagnosis Records\" as an Information Object and creating a relationship (typically \"Uses\") to the Business"
      },
      {
        id: "dbit_15",
        domain: "General CIS-DF",
        type: "multiple",
        question: "Which are general usage guidelines for location records?",
        options: [
          "Hierarchical",
          "Non-hierarchical",
          "Unique",
          "Parent field populated occasionally",
          "Come from multiple sources Option F : Clear to end users",
        ],
        correct: [0, 2],
        explanation: "Based on the source materials, the general usage guidelines for location records are: Clear to end users Hierarchical Unique Detailed Explanation The sources emphasize establishing a well-defined structure and ensuring clarity when configuring location records in the CMDB: Hierarchical: Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 34/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 35/92 Location records sh"
      },
      {
        id: "dbit_16",
        domain: "Ingest – IRE & Integration",
        type: "multiple",
        question: "Which three metrics are visible in the CMDB 360 view within the CMDB Workspace, providing key analytics on multisource data ingestion? (Select 3) Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 36/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 37/92",
        options: [
          "CIs by number of Discovery sources (reported by multiple sources)",
          "Total number of CIs collected for each discovery source",
          "CIs reported by a single discovery source",
          "Unassigned Data Manager task",
          "Duplicate CI Remediator status",
        ],
        correct: [0, 1, 2],
        explanation: "The three metrics visible in the CMDB 360 view within the CMDB Workspace, which provide key analytics on multisource data ingestion, are: CIs reported by a single discovery source Total number of CIs collected for each discovery source CIs by number of Discovery sources (reported by multiple sources) Explanation The CMDB 360 feature, which includes the Multisource CMDB functionality, offers high-level insights into data ingestion through an analytics dashboard accessible in the CMDB 360 view w"
      },
      {
        id: "dbit_17",
        domain: "General CIS-DF",
        type: "single",
        question: "What is the primary operational consequence when a CMDB Administrator sets the `glide.class.switched.enabled` system property to false?",
        options: [
          "The CI's Discovery Source is set to 'duplicate'.",
          "The system prevents all class upgrades and downgrades.",
          "The CI is automatically deleted from the CMDB.",
          "If the IRE finds a match but determines the CI belongs to a different branch (Class Switch), a Reclassification Task is generated.",
        ],
        correct: [3],
        explanation: "Correct Answer: If the IRE finds a match but determines the CI belongs to a different branch (Class Switch), a Reclassification Task is generated. Explanation: A Class Switch occurs when a Configuration Item (CI) needs to be moved to a different branch in the class hierarchy (e.g., reclassifying a CI from the Linux Server class to the Windows Server class). Default Behavior: By default, reclassification happens automatically. Property set to False: When a CMDB Administrator sets the system prop"
      },
      {
        id: "dbit_18",
        domain: "General CIS-DF",
        type: "multiple",
        question: "What are 3 pillars to focus on to achieve a successful data foundation?",
        options: [
          "Compliance",
          "Insight",
          "Correctness",
          "Completeness",
          "Ingest Option F : Govern",
        ],
        correct: [1, 4],
        explanation: "The two primary sets of pillars are: 1. Pillars for CMDB Operationalization and Strategy ServiceNow details three pillars that represent the key stages and areas of focus required to operationalize and maintain the health of the CMDB, addressing major customer pain points: Ingest: This pillar focuses on how the CMDB is populated, identified, and reconciled. This involves automating the flow of data into the CMDB at a frequency that supports defined use cases. Tools associated with this pillar in"
      },
      {
        id: "dbit_19",
        domain: "Ingest – Discovery",
        type: "multiple",
        question: "Cloud Dimensions wants to use Dynamic Reconciliation Rules and the CMDB 360 View to retain historical attribute values from multiple discovery sources. What two prerequisites must the CMDB Administrator fulfill to enable this functionality?",
        options: [
          "Run the CMDB Get Well Metric Collection job.",
          "Install the ITOM Discovery License plugin.",
          "Configure reconciliation rules for all CI classes.",
          "Set the system property glide.identification_engine.multisource_enabled to true (referenced as required Multisource system property).",
        ],
        correct: [1, 3],
        explanation: "The functionality described—tracking and retaining values from multiple sources to support both Dynamic Reconciliation and the detailed historical view offered by CMDB 360—is part of ServiceNow's Multisource CMDB feature. The two prerequisites for enabling Multisource CMDB are: System Property Activation: The core control for turning on the Multisource CMDB data collection is the system property glide.identification_engine.multisource_enabled. It must be set to true to activate the logging of a"
      },
      {
        id: "dbit_20",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "When configuring a Dynamic Reconciliation Rule to resolve attribute conflicts from Multisource CMDB data, which of the following are valid validation types (statuses) you can select? (Choose two.)",
        options: [
          "Most reported",
          "Last updated",
          "Highest priority",
          "Last created",
          "Owner approved Option F : Smallest value",
        ],
        correct: [0],
        explanation: "Explanation Dynamic Reconciliation Rules (available when CMDB 360 / Multisource CMDB is enabled) allow you to select a \"winning\" attribute value based on the data itself, rather than just the priority of the discovery source. The 5 valid types for Dynamic Reconciliation are: (important to remember!) Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 46/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 47/92 Smalle"
      },
      {
        id: "dbit_21",
        domain: "Insight – Query & Visualization",
        type: "single",
        question: "Which feature of the CMDB Workspace provides a visual, graphical representation of CIs and their relationships, offering contextual information on associated Incidents, Changes, and Problems?",
        options: [
          "CMDB Query Builder",
          "Intelligent Search",
          "CMDB 360 View",
          "Unified Map",
        ],
        correct: [3],
        explanation: "The CMDB Workspace feature that provides a visual, graphical representation of CIs and their relationships, offering contextual information on associated Incidents, Changes, and Problems is the Unified Map. Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 48/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 49/92 The correct choice is Unified Map. Explanation The sources extensively describe the functionality o"
      },
      {
        id: "dbit_22",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "The CMDB team configures health inclusion rules so that: Network devices in a certain lab are excluded from CMDB Health All other network devices remain included Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 50/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 51/92 Later, a manager asks why the health score for the Network gear looks higher after this change. Which is the most accurate explanation?",
        options: [
          "Inclusion rules only change the dashboard layout, not the scores",
          "Inclusion rules automatically repair all CIs covered by them",
          "Inclusion rules turn off metrics at class level for all network devices",
          "Inclusion rules move excluded CIs to a separate archive table",
          "Excluding the lab devices means they are no longer counted in the health calculations",
        ],
        correct: [4],
        explanation: "The correct explanation is: Excluding the lab devices means they are no longer counted in the health calculations Why this is the correct explanation This is a classic example of how Health Inclusion Rules function as a filter for the calculation engine. The \"Denominator\" Effect: CMDB Health scores are essentially a percentage. The Scenario: Lab devices are often \"messy\"—they might be missing attributes (Completeness), be duplicates (Correctness), or have policy violations (Compliance) becaus"
      },
      {
        id: "dbit_23",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "What is the main purpose of the Life Cycle Mapping [life_cycle_mapping] table?",
        options: [
          "It stores the current lifecycle values for every CI and asset, one row per record",
          "It stores CMDB group definitions used by CMDB Health dashboards",
          "It stores all possible combinations of lifecycle stage and lifecycle status that are allowed in the system",
          "It stores mappings from lifecycle fields to Service Portfolio entries only",
          "It stores mapping rules from one legacy status field (for example, install_status or operational_status) to a CSDM lifecycle pair (lifecycle stage + lifecycle status), including an optional reverse-sync choice Option F : This choice is correct because the main purpose of the Life Cycle Mapping table is to store mapping rules from legacy status fields to CSDM lifecycle pairs, allowing for the synchronization of lifecycle statuses.",
        ],
        correct: [4],
        explanation: "Product docs say the base system includes Life Cycle Mapping [life_cycle_mapping], pre-populated with rules that map widely used legacy status values to CSDM lifecycle value pairs (stage + status), and articles on CSDM lifecycle explain that this table also contains the Reverse sync choice attribute for bi-directional mapping. [It was drag and drop and the answer (table name) had to be matched with definition]"
      },
      {
        id: "dbit_24",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "You have 10 servers part of a CMDB group. (Servers 1 -10). What will be the percentage listed on the Correctness scorecard - non-duplicate metric for the group given the following information. Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 54/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 55/92 Server 1 fails the non-duplicate metric Server 2 fails the non-duplicate metric Server 3 fails the non-stale metric Server 4 fails the non-orphan metric The remaining servers pass all three metrics.",
        options: [
          "60%",
          "20%",
          "80%",
          "90%",
        ],
        correct: [2],
        explanation: "80% would be the correct answer as only 8 of the 10 servers in the group passed the non-duplicate metric. Servers 1 and 2 failed the metric while the remaining 8 servers passed this metric. Domain CMDB Health"
      },
      {
        id: "dbit_25",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Defines policies for retiring CIs that are no longer in use, often based on criteria like age or lack of discovery",
        options: [
          "Data Certification",
          "Retire",
          "Delete",
          "Archive",
          "Attestation",
        ],
        correct: [1],
        explanation: "[It was drag and drop and the answer (policy type) had to be matched with it's definition (explained with one sentence)] Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 56/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 57/92"
      },
      {
        id: "dbit_26",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Your CMDB has many server CIs that have not been updated for more than 18 months. The infrastructure team confirms that most of these servers were physically removed from the data center, but they still want some time to refer to configuration history for audits before the records are fully removed. As the CMDB admin using CMDB Data Manager, which combination of policies best fits this requirement?",
        options: [
          "Only an Archive policy that moves the CIs to an archive table as soon as they are stale",
          "A Retire policy followed by a Delete policy that runs on archived records",
          "A Retire policy followed by an Archive policy for the stale servers",
          "Only a Delete policy that removes the CI as soon as it becomes stale",
          "A Data Certification policy that asks owners to confirm each server CI every 30 days",
        ],
        correct: [2],
        explanation: "The correct combination is: A Retire policy followed by an Archive policy for the stale servers Why this is the correct solution This approach follows the recommended CMDB CI Lifecycle management (Operate -> Retire -> Archive -> Purge) and leverages ServiceNow's Data Manager capabilities to automate the transition. Retire Policy: Action: The first policy identifies CIs that have not been updated for 18 months (stale). It sets their status to \"Retired\" (and usually clears operational status). Pu"
      },
      {
        id: "dbit_27",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "You are a CMDB Architect designing a new integration to bring hardware assets into the CMDB from a third- party source. You need a solution that processes data through the Identification and Reconciliation Engine (IRE) to respect CI Identification Rules and Reconciliation Rules. Which data ingestion method inherently leverages the IRE for this purpose?",
        options: [
          "Table API (REST or SOAP)",
          "Import sets with transform maps",
          "IntegrationHub ETL",
        ],
        correct: [2],
        explanation: "IntegrationHub ETL Explanation Integration Hub ETL is the correct answer because it is purpose-built to use the Identification and Reconciliation Engine (IRE) by default. Native IRE Integration: When you use Integration Hub ETL, the system automatically converts your data mappings into an IRE payload. This ensures that all incoming data is checked against Identification Rules (to prevent duplicates) and Reconciliation Rules (to ensure data authority) before it touches the CMDB. No Scripting Requ"
      },
      {
        id: "dbit_28",
        domain: "Ingest – IRE & Integration",
        type: "multiple",
        question: "An administrator is attempting to import User (sys_user) data into the CMDB using a new IntegrationHub ETL integration to ensure all user records adhere to CMDB quality standards. The integration fails, even though the target table is listed as supported. The log indicates that the IRE is not properly engaging the User table for identification. What are the two prerequisite steps the administrator must verify or complete to enable IRE support for the User table?",
        options: [
          "The administrator must set the glide.required.attribute.enabled property to true",
          "The User table name (sys_user) must be added to the system property glide.identification_engine.non_cmdb_tables.",
          "An Identification Rule (CI Identifier) must be created specifically for the User table.",
          "The User table must be extended from the cmdb_ci table.",
        ],
        correct: [1, 2],
        explanation: "The scenario involves integrating data into a supported non-CMDB table (User [sys_user]) using IntegrationHub ETL (IH-ETL), where the Identification and Reconciliation Engine (IRE) is failing to engage [Query]. Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 62/92 Exam CIS-DF Questions & Answers (Verify Dumps) | PDF | Information Retrieval | Hierarchy 63/92 IH-ETL is designed to automatically process imported data through the IRE to maintain data integr"
      },
      {
        id: "dbit_29",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "Cloud Dimensions is reviewing the metrics provided by their CMDB Correctness Scorecard. In reviewing the Duplicate metric for the Server class, it displays Healthy CIs/Evaluated 700/800. Which of the following is true regarding the duplicate server records calculated on the Duplicate metric?",
        options: [
          "700 server records are duplicates in the CMDB",
          "100 server records are duplicates in the CMDB",
          "700 Linux and 800 Windows server records are duplicates in the CMDB",
          "800 server records are duplicates in the CMDB",
        ],
        correct: [1],
        explanation: "The correct answer is: 100 server records are duplicates in the CMDB. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "dbit_30",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A CMDB Data Manager needs to access the ServiceNow platform to create, publish, and manage policies that automate and govern CI lifecycle operations, ensuring the CMDB remains healthy and efficient. Where can the Data Manager do this?",
        options: [
          "CMDB Workspace C CMDB 360 tab",
          "Service Operations Workspace CIS-DF Real Exam Questions Help You Study | PDF | Patient | Data Management 4/24 p y | y | p | CIS-DF Real Exam Questions Help You Study | PDF | Patient | Data Management 5/24",
          "CI Class Manager",
          "CMDB Workspace C Management tab",
        ],
        correct: [3],
        explanation: "Comprehensive and Detailed Explanation (200C300 words): The CMDB Data Manager performs governance activities such as creating, publishing, and managing lifecycle policies (archival, certification, attestation, cleanup) to ensure long-term CMDB health. These activities are executed within the CMDB Workspace, specifically under the Management tab. In ServiceNow, the CMDB Workspace C Management tab is the centralized location for CMDB governance operations. From here, Data Managers can define polic"
      },
      {
        id: "dbit_31",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "A Configuration Management Process Owner is preparing solution options for presentation to technical governance for ingesting custom CIs into the CMDB. The solution must align with best practices, minimize future technical debt, and ensure upgrade compliance. Which solutions accomplish this? (Choose 2 options) CIS-DF Real Exam Questions Help You Study | PDF | Patient | Data Management 10/24 p y | y | p | CIS-DF Real Exam Questions Help You Study | PDF | Patient | Data Management 11/24",
        options: [
          "Repurposing a base CI class and renaming attributes as required",
          "Installing or upgrading the CMDB CI Class Models Store application to find a suitable existing CI class accommodating any new attributes",
          "Extending the existing Asset class table to custom CI class attributes",
          "Extending an existing CI class table to accommodate the custom CI class attributes",
        ],
        correct: [1],
        explanation: "Comprehensive and Detailed Explanation (200C300 words): In ServiceNow, ingesting custom CIs must be done with a strong focus on upgrade safety, governance, and long-term maintainability. Data Foundations guidance explicitly discourages repurposing or overloading base classes, as this creates technical debt and upgrade risk. Option B is a best practice because the CMDB CI Class Models Store delivers ServiceNow-supported CI classes that align with platform evolution. Before creating or extending c"
      },
      {
        id: "dbit_32",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "The CMDB Administrator group aims to display meaningful results on the CMDB Health Dashboard C Compliance Scorecard for server records that are not on the latest patch. What must be configured to achieve this goal?",
        options: [
          "Certification Filter, Certification Template, Audit",
          "Technical Service Offerings, Dynamic CI Groups, CMDB Groups",
          "Stale, Orphan, Duplicate",
          "Certification Policies, Data Filters, Scheduled Jobs",
        ],
        correct: [3],
        explanation: "CIS-DF Real Exam Questions Help You Study | PDF | Patient | Data Management 12/24 p y | y | p | CIS-DF Real Exam Questions Help You Study | PDF | Patient | Data Management 13/24 Comprehensive and Detailed Explanation (200C300 words): In ServiceNow, the Compliance dimension of the CMDB Health Dashboard is driven by Data Certification. To surface meaningful compliance results?such as identifying servers that are not on the latest patch?the platform requires a combination of Certification Policie"
      },
      {
        id: "dbit_33",
        domain: "General CIS-DF",
        type: "single",
        question: "Which are values of CMDB? (Choose 2 options)",
        options: [
          "Strengthening operational resiliency",
          "Streamlining Incident and Change Management",
          "Automating maintenance for CI relationships",
          "Collecting and managing financial data",
        ],
        correct: [0],
        explanation: "Comprehensive and Detailed Explanation (200C300 words): The CMDB is a foundational capability that enables organizations to operate IT services with confidence, resilience, and efficiency. Its value lies not in automation for its own sake or financial data management, but in how it supports service-aware operations and decision-making. Strengthening operational resiliency (Option A) is a core value of the CMDB. By maintaining accurate configuration data and relationships, organizations can bette"
      },
      {
        id: "dbit_36",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "A CMDB Administrator needs to create a new CI class for an Internet of Things (IoT) Sensor in ServiceNow. What are the recommended practices for this activity? (Choose 2 options)",
        options: [
          "Delete an unused class and replace it with the new one",
          "Install or update the CMDB CI Class Models Store application and verify the class does not already exist",
          "Add a new class under an appropriate parent class",
          "Modify an existing class",
        ],
        correct: [1],
        explanation: "Comprehensive and Detailed Explanation (200C300 words): Creating new CI classes is a high-impact configuration activity and must follow strict Data Foundations and CSDM-aligned best practices to avoid long-term technical debt and upgrade risk. Option B is a recommended first step. Before creating any new CI class, administrators should install or update the CMDB CI Class Models Store application and verify whether an appropriate class already exists. ServiceNow frequently delivers new CI classes"
      }
    ]
  }
,
  "scribd-cis-csdm-dumps": {
    name: "Scribd CIS CSDM & CMDB Dumps (35 Questions)",
    questions: [
      {
        id: "scis_4",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "A CMDB Manager wants to improve data quality using the CMDB Health Dashboard. What needs to happen to generate CMDB health scores?",
        options: [
          "Nothing, CMDB health scores are calculated by default",
          "The plugin, CMDB health calculation, needs to be installed",
          "The scheduled jobs for the CMDB Health Dashboard must be activated",
        ],
        correct: [2],
        explanation: "The correct answer is: The scheduled jobs for the CMDB Health Dashboard must be activated. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "scis_5",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "An organization is changing data centers and needs to know the consequences of the planned changes. How can Application Service mapping be used as part of Change Management?",
        options: [
          "To understand the business impact of CIs",
          "To identify which devices will go offline first",
          "To understand the physical location of CIs",
        ],
        correct: [0],
        explanation: "The correct answer is: To understand the business impact of CIs. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_7",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "A CMDB Configuration Manager is reviewing the metrics on the CMDB Health Dashboard's Correctness Scorecard for the Server class which consists of a total of 60,000 servers in the CMDB. For the Duplicate metric, it shows Healthy CIs/Evaluated as 59,000/60,000. For the Orphan metric, it shows Healthy CIs/Evaluated as 45,000/50,000. Which configuration explains the difference in the scope of Server CIs (60,000 vs. 50,000) evaluated between the two metrics?",
        options: [
          "The Duplicate metric has a Health Inclusion rule configured for the Server class.",
          "The Orphan metric has a CMDB Group configured for the Server class.",
          "The Duplicate metric has a CMDB Group configured for the Server class.",
          "The Orphan metric has a Health Inclusion rule configured for the Server class.",
        ],
        correct: [3],
        explanation: "The correct answer is: The Orphan metric has a Health Inclusion rule configured for the Server class.. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "scis_8",
        domain: "Govern – Health & Dashboard",
        type: "multiple",
        question: "A CMDB Administrator wants to run the Services Have Owners identified playbook to remediate the issues shown in the CMDB Data Foundations Dashboard. Which remediation playbooks would be used? (Choose 2 options)",
        options: [
          "Fix Data",
          "Report Data",
          "Analyze Data",
          "Govern Data",
        ],
        correct: [0],
        explanation: "The correct answer is: Fix Data. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "scis_9",
        domain: "Govern – Health & Dashboard",
        type: "multiple",
        question: "Configuration Management needs to ensure data quality for all CIs in the CMDB. What areas of data quality for CIs are in the CMDB Health Dashboard? (Choose 2 options)",
        options: [
          "Upgraded CIs",
          "Downgraded CIs",
          "Stale CIs",
          "Missing CIs",
          "Duplicate CIs",
        ],
        correct: [1],
        explanation: "The correct answer is: Downgraded CIs. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "scis_11",
        domain: "CSDM & Lifecycle",
        type: "multiple",
        question: "CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 6/54 CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 7/54 A CMDB Administrator needs to create a new CI class for the Internet of Things (IoT) Sensor in ServiceNow. What are the recommended practices for this specific activity? (Choose 2 options)",
        options: [
          "Delete an unused class, and replace it with the new one",
          "Add a new class under an appropriate parent class",
          "Install or upgrade the CMDB CI Class Models store application, and verify the class does",
          "Modify an existing class",
        ],
        correct: [0],
        explanation: "The correct answer is: Delete an unused class, and replace it with the new one. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_14",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A development team is working on a project and an application will be deployed to many servers. There will be several security requirements that must be adhered to follow regulatory compliance because the application will be holding customer personal data (PII and PCI). Where in the CSDM does the development team look to store the information that will be used to satisfy the audits?",
        options: [
          "Technology Management Service Offerings (Technical Service Offerings) and Dynamic CI",
          "Business Applications and Information Objects",
          "Customer Service Offerings and Databases",
        ],
        correct: [0],
        explanation: "The correct answer is: Technology Management Service Offerings (Technical Service Offerings) and Dynamic CI. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_15",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "A Data Center Manager is working with the CMDB CI Class Manager to define the relationship between Application Servers and the Applications they host. The company has multiple Application Servers that host one or more Applications. Which describes the relationship between the Application Server table [cmdb_ci_app_server] and the Application table [cmdb_ci_appl]?",
        options: [
          "One-to-one",
          "Many-to-many",
          "Many-to-one",
          "One-to-many",
        ],
        correct: [1],
        explanation: "The correct answer is: Many-to-many. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "scis_16",
        domain: "Ingest – Discovery",
        type: "single",
        question: "An organization needs to maintain non-discoverable attributes, such as warranty expiration dates, for hardware CIs. These attributes are not updated by automated discovery tools. What method ensures these attributes are accurately maintained for all CIs?",
        options: [
          "Use a scheduled data import to update the attributes from an external source",
          "Use the CMDB Reconciliation Engine to update the attributes",
          "Create a new CI class specifically for non-discoverable attributes",
        ],
        correct: [0],
        explanation: "The correct answer is: Use a scheduled data import to update the attributes from an external source. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "scis_17",
        domain: "Ingest – Discovery",
        type: "single",
        question: "The CMDB Configuration Management team has successfully developed a healthy and trusted CMDB. They have integrated discovered infrastructure data, accurately referenced non-discoverable data (such as change and support group information), and made the CMDB service-aware using Service Mapping. Which field on a configuration form is automatically populated after a CI is selected that references an appropriate support group?",
        options: [
          "Managed By group",
          "Assignment Group",
          "Support Group",
          "Approval Group",
          "Change Group",
        ],
        correct: [2],
        explanation: "The correct answer is: Support Group. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "scis_18",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "According to the Common Service Data Model (CSDM), a server team is requesting a catalog item be created for infrastructure upgrade requests. Which role is involved in initiating the request and defining requirements? CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 10/54 CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 11/54",
        options: [
          "Technology Service Owners",
          "Application Service Owners",
          "Enterprise Architect",
        ],
        correct: [0],
        explanation: "The correct answer is: Technology Service Owners. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_19",
        domain: "Ingest – Discovery",
        type: "single",
        question: "The Apache Web Server Identification Rule is configured with the following Criterion attributes: Class Configuration file Version Yesterday, an Apache Web Server CI was discovered as part of Service Mapping. Today, the application owner upgraded Apache to a different version and reran discovery of the service. What will happen in the CMDB?",
        options: [
          "A new Apache Web Server CI is created.",
          "The Apache Web Server CI will be reclassified as a Web Server CI.",
          "The existing Apache Web Server CI will be reconciled and its version will be updated.",
          "A duplication error will occur.",
        ],
        correct: [0],
        explanation: "The correct answer is: A new Apache Web Server CI is created.. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "scis_21",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A Platform Data Owner wants to improve data quality with a few reconciliation rules across the five discovery sources that are being used. The Data Owner knows the best option is to include CMDB 360/Multisource CMDB to manage and monitor discovery sources, but the company currently does not have a license for ITOM Discovery that is required for CMDB 360/Multisource CMDB. What can the Data Owner do in this case?",
        options: [
          "The IRE reconciliation rules can use discovery sources regardless of CMDB 360 being",
          "CMDB 360/Multisource is a platform product that can be used immediately.",
          "ITOM Discovery needs to be purchased to take advantage of the multisource IRE Rules.",
        ],
        correct: [0],
        explanation: "The correct answer is: The IRE reconciliation rules can use discovery sources regardless of CMDB 360 being. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "scis_23",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "A CMDB Administrator identifies duplicate CIs. One was created by a manual import, and the other one was created by automated discovery. The discovered CI has the latest IP address, while the manually imported CI has an accurate relationship to a critical business application. How does the Administrator use the Duplicate CI Remediator to resolve this issue?",
        options: [
          "Retain the discovered CI, and delete the manually imported CI",
          "Retain the discovered CI, but merge the relationship from the manually imported CI",
          "Retain the manually imported CI, and delete the discovered CI",
          "Merge the two CIs automatically, retaining all attributes from the discovered CI",
        ],
        correct: [1],
        explanation: "The correct answer is: Retain the discovered CI, but merge the relationship from the manually imported CI. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "scis_24",
        domain: "General CIS-DF",
        type: "multiple",
        question: "An Asset Manager wants to ensure that Asset records and CI records are kept synchronized automatically. How does the Manager do this? (Choose 2 options)",
        options: [
          "Ensure one-to-one physical mapping between Asset and CI",
          "Ensure that the business rule to update Asset fields on change on the CI table is active",
          "Ensure that scheduled jobs are run during off-business hours to ensure that sync happens",
          "Ensure that the business rule to update CI fields on change on the asset table is active",
        ],
        correct: [0],
        explanation: "The correct answer is: Ensure one-to-one physical mapping between Asset and CI. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "scis_26",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "In a company there is a need to understand the CSDM maturity level needed. Different stakeholders listed a number of use cases that they expect over time. Which use case requires information objects?",
        options: [
          "The SecOps team wants to understand the operational risk in the Business Application",
          "The Business Service Management team wants to understand the operational impact for",
          "The Asset Management team wants to understand the asset life cycle compliancy in a",
          "The Customer Service team wants to onboard pro-active case management.",
          "The Event Operations team wants to automate their events into incident for operational",
        ],
        correct: [0],
        explanation: "The correct answer is: The SecOps team wants to understand the operational risk in the Business Application. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_28",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "A CMDB Administrator is reviewing the health of the CMDB and notices a large percentage of the Hardware CIs are missing serial numbers. The Administrator is concerned this may cause duplicate CIs and would like to resolve the issue in a timely manner. What structured guidelines provided by ServiceNow are available to troubleshoot and resolve the issue?",
        options: [
          "CMDB Health Dashboard Playbooks",
          "CSDM Now Create Playbooks",
          "CMDB Data Foundations Dashboard Playbooks",
          "CSDM Data Foundations Dashboard Playbooks",
        ],
        correct: [0],
        explanation: "The correct answer is: CMDB Health Dashboard Playbooks. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "scis_29",
        domain: "General CIS-DF",
        type: "multiple",
        question: "Which ServiceNow solution creates automatic relationships? (Choose 2 options)",
        options: [
          "Workflow Studio",
          "Service Mapping",
          "IntegrationHub ETL",
          "Discovery",
        ],
        correct: [1],
        explanation: "The correct answer is: Service Mapping. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "scis_30",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "User endpoint devices are imported into the CMDB and populate the 'Assigned to' [assigned_to] field on the Computer [cmdb_ci_computer] CI. The Asset team puts in a CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 18/54 CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 19/54 request for the Configuration Analysts to populate the 'Assigned to' field on the related Asset. What action does a Configuration Analyst take to achieve this in an automated way?",
        options: [
          "Use the Asset-CI Field Mapping module to create a new rule to replicate the 'Assigned to'",
          "Configure a business rule on the computer table to use a script to populate the 'Assigned",
          "Hide the 'Assigned to' field on the asset record and create a new field that dot walks to",
        ],
        correct: [0],
        explanation: "The correct answer is: Use the Asset-CI Field Mapping module to create a new rule to replicate the 'Assigned to'. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_31",
        domain: "Insight – Query & Visualization",
        type: "multiple",
        question: "A service owner is using Unified Map to understand the composition of a service but wants to filter out irrelevant information. Which options are available to the service owner from the filter panel? (Choose 2 options)",
        options: [
          "CI type",
          "Discovery source",
          "Managed by group",
          "Business criticality",
        ],
        correct: [2],
        explanation: "The correct answer is: Managed by group. CMDB Query Builder creates complex queries across CI classes and relationships. NLQ (Natural Language Query) allows querying in plain English. Unified Map/Dependency Views visualize CI relationships and service compositions. CMDB Workspace provides centralized management with tabs for CMDB 360, Insights, and Management."
      },
      {
        id: "scis_32",
        domain: "ITSM Integration",
        type: "single",
        question: "A Change Manager aims to streamline ITSM processes by automatically populating fields on the Change form when a CI is selected. The Configuration Management team is working to ensure that the Change Group field is populated for all managed CIs. As a result, which base system field on the incident form will be automatically populated after selecting a CI?",
        options: [
          "Approval group",
          "Managed by group",
          "Assignment group",
          "Change group",
        ],
        correct: [0],
        explanation: "The correct answer is: Approval group. A service-aware CMDB enables Change Management by providing impact analysis through Application Service Mapping. When a CI is selected on an Incident form with a configured support group, the Assignment Group is auto-populated. Change impact can be assessed through the Unified Map showing dependencies."
      },
      {
        id: "scis_36",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A CMDB Administrator is implementing a Vulnerability Response or Security Incident Response and needs to ensure customers have enough context to estimate risk and set task priorities. Which Get Well Playbook from the CSDM Data Foundations Dashboard helps with this?",
        options: [
          "Locations without a Parent Location",
          "Percentage of Custom Status Values for CI Life Cycle Stages",
          "Application Services with Business Application Relationships",
          "Named Product Models without Product Owners",
        ],
        correct: [0],
        explanation: "The correct answer is: Locations without a Parent Location. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_38",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A Platform Owner is collaborating with stakeholders in the manufacturing industry to align their CIs with the CSDM 5 framework. They need to map production line monitoring systems to the appropriate CSDM domain. Which CSDM 5 domain does the Platform Owner use?",
        options: [
          "Foundation",
          "Build and Integration (Build)",
          "Service Consumption (Sell/Consume)",
          "Service Delivery (Manage Technical)",
          "Design and Planning (Design)",
        ],
        correct: [0],
        explanation: "The correct answer is: Foundation. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_40",
        domain: "Govern – Data Manager & Policies",
        type: "multiple",
        question: "A Configuration Management Process Owner is preparing solution options for presentation to the technical governance board for ingesting custom CIs into the CMDB. The solution needs to align with best practice, minimize the cost of future work (technical debt) and ensure compliance with future upgrades. Which solutions accomplish this? (Choose 2 options)",
        options: [
          "Extending an existing CI class table to accommodate the custom CI class attributes",
          "Installing or upgrading the 'CMDB CI Class Models' store application to find a suitable",
          "Repurposing a base CI class and rename attributes, as required",
          "Extending an existing Asset class table to accommodate the custom CI class attributes",
        ],
        correct: [0],
        explanation: "The correct answer is: Extending an existing CI class table to accommodate the custom CI class attributes. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "scis_41",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A customer's CMDB is aligned to the CSDM Walk stage. What benefit is provided by the CMDB?",
        options: [
          "Improves the implementation velocity of APM Foundation for future business application",
          "Enables impact assessments for incident, problem, and change on Business Services",
          "Allows for additional stratification of Technical team's support structure along the lines of",
        ],
        correct: [0],
        explanation: "The correct answer is: Improves the implementation velocity of APM Foundation for future business application. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_42",
        domain: "Ingest – IRE & Integration",
        type: "multiple",
        question: "The following Reconciliation Rules were configured for ServiceNow, Altiris, and SCCM: (Table shown with priorities: ServiceNow: 100, Altiris: 200, SCCM: 300) Which are true? (Choose 2 options)",
        options: [
          "Data collected with a discovery source of ServiceNow can insert new records into the",
          "Data collected with a discovery source of Altiris can update records inserted by SCCM into",
          "Data collected with a discovery source of SCCM can be inserted as new records in the",
          "Data collected with a discovery source of SCCM can update any record in the Windows",
        ],
        correct: [0],
        explanation: "The correct answer is: Data collected with a discovery source of ServiceNow can insert new records into the. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "scis_44",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A CMDB Administrator wants to improve data quality related to the CSDM. Which action should the Administrator take to meet this goal? CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 28/54 CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 29/54",
        options: [
          "Use the CSDM Data Foundations Dashboard",
          "Start the ServiceNow Health Scan",
          "Use the default configured CMDB Health Dashboard",
        ],
        correct: [0],
        explanation: "The correct answer is: Use the CSDM Data Foundations Dashboard. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_48",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 30/54 CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 31/54 With CMDB 360/Multisource CMDB the Dynamic Reconciliation Rules will also be enabled. Based on the request of the management, a CMDB Administrator has to set up multiple Dynamic Reconciliation Rules. Which are available 'Dynamic Rule Types' within the 'Create Reconciliation Rule' wizard?",
        options: [
          "Last Updated",
          "Last Created",
          "Smallest Value",
          "Most Reported",
        ],
        correct: [0],
        explanation: "The correct answer is: Last Updated. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_49",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "When configuring a CMDB Data Manager policy, which group reference field should be set?",
        options: [
          "Approval Group",
          "Change Group",
          "Support Group",
          "Managed By Group",
        ],
        correct: [0],
        explanation: "The correct answer is: Approval Group. CMDB Data Manager automates CI lifecycle governance through policies: Attestation (confirm CI still exists), Data Certification (validate specific attribute values), Archive (move stale CIs), and Retirement (end-of-life CIs). Policies generate tasks assigned to class owners or designated groups. The CI Class Manager designates group ownership."
      },
      {
        id: "scis_51",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A customer wants recently imported server records to be automatically reclassified into more specific CMDB classes after being discovered by ServiceNow Discovery. During the discovery process, if existing Server [cmdb_ci_server] records are reclassified into the Linux [cmdb_ci_linux_server] and Windows [cmdb_ci_win_server] classes, which reclassification operation occurred?",
        options: [
          "Class Switch",
          "Class Downgrade",
          "Class Upgrade",
        ],
        correct: [0],
        explanation: "The correct answer is: Class Switch. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "scis_52",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "A CMDB Administrator needs to import external data into the CMDB. As the CMDB Administrator wants to reduce the risk for creating duplicates and update information from unauthorized sources, it has to be ensured that the Identification and Reconciliation API will not be bypassed. What is the recommended method to import data into the CMDB utilizing the Identification and Reconciliation API?",
        options: [
          "Import Sets and Transform Maps",
          "IntegrationHub ETL",
          "Table API (REST API or SOAP API)",
        ],
        correct: [0],
        explanation: "The correct answer is: Import Sets and Transform Maps. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "scis_53",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Two new CI records are imported into the hardware class of the CMDB: CI1: The name of this CI record matches the name of an existing CI record in the CMDB. CI2: The IP address of this CI record matches the IP address of an existing CI record in the CMDB. Which is correct based on the identification rule and the imported CI records?",
        options: [
          "CI1 and CI2 both will be updated with matching records.",
          "CI1 will be updated with matching record and CI2 will be inserted as new record.",
          "CI1 will be inserted as new record and CI2 will be updated with matching record.",
          "CI1 and CI2 both will be inserted as new records.",
        ],
        correct: [0],
        explanation: "The correct answer is: CI1 and CI2 both will be updated with matching records.. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "scis_54",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 34/54 CIS CSDM&CMDB E5afca4c Fc2a 4cc4 920f 6fa3e547467b | PDF | Databases | Web Server 35/54 A Configuration Manager has configured multiple data sources which are all authorized to the same class and the same set of attributes in the CMDB. What can the Configuration Manager do to control which data source should be the authoritative source of truth for a specific class and set of attributes?",
        options: [
          "Assign a run order to each data source in the identification rules",
          "Configure data refresh rules with a specific time period",
          "Assign a priority to each data source in the reconciliation rules",
          "Manually run the data source updates in the correct order",
        ],
        correct: [0],
        explanation: "The correct answer is: Assign a run order to each data source in the identification rules. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "scis_55",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "A CMDB Administrator, viewing the CMDB Data Foundations Dashboard, notices the Unique Locations Result percentage low. What is the recommended process from the associated playbook to correct this issue?",
        options: [
          "Retain the location that matches the organization's standard naming convention, and",
          "Keep both locations as either can be used as a valid alternate location.",
          "Review both locations, update CIs with the correct location and delete the duplicate",
          "Use the Duplicate CI Remediator to merge the duplicate location records.",
        ],
        correct: [0],
        explanation: "The correct answer is: Retain the location that matches the organization's standard naming convention, and. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "scis_57",
        domain: "CSDM & Lifecycle",
        type: "multiple",
        question: "A CMDB Administrator has built a number of Technology Management Service Offerings (Technical Service Offerings) based on Dynamic CI Groups to better maintain group alignment for the member CI. Which Groups are synced to CIs from the offering that has a relationship to a Dynamic CI Group? (Choose 2 options)",
        options: [
          "Approval Group",
          "Owned by Group",
          "Support Group",
          "Managed by Group",
        ],
        correct: [0],
        explanation: "The correct answer is: Approval Group. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      }
    ]
  }
,
  "skillcertpro-combined": {
    name: "SkillCertPro Practice (26 Questions)",
    questions: [
      {
        id: "sc_1",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Which ServiceNow solution enables agent-based discovery of Configuration Items (CI)?",
        options: [
          "IntegrationHub ETL",
          "ServiceNow Discovery",
          "Agen",
          "Clien",
          "llec",
          "Service Graph Connectors",
        ],
        correct: [0],
        explanation: "The correct answer is: IntegrationHub ETL. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "sc_2",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "After an external inventory source runs, the Identification and Reconciliation Engine (IRE) attempts to change",
        options: [
          "an existing Windows Server CI to the generic Server CI class because essential Windows-specific attributes",
          "were lost or missing. What type of reclassification behavior is the IRE attempting to execute?",
          "Upgrade",
          "Switch",
          "The type of reclassification behavior the Identification and Reconciliation Engine (IRE) is attempting to",
          "execute is a Downgrade.",
        ],
        correct: [0],
        explanation: "The correct answer is: an existing Windows Server CI to the generic Server CI class because essential Windows-specific attributes. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "sc_3",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "From the CMDB Data Foundations Dashboard, if metric X has a higher Priority than metric Y, what is a good",
        options: [
          "reason to take action on remediating metric Y first?",
          "highe",
          "emedia",
          "Metric Y has a remediation playbook",
          "Metric Y has a lower Result percentage than metric X",
          "Metric Y is on the Best Practices tab and metric X is not",
        ],
        correct: [0],
        explanation: "The correct answer is: reason to take action on remediating metric Y first?. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "sc_4",
        domain: "Govern – Data Manager & Policies",
        type: "single",
        question: "To operationalize and maintain the health of the CMDB, ServiceNow has detailed which of the following pillars",
        options: [
          "to success. (Choose 3)",
          "Design",
          "Compliance",
          "Inge",
          "The sources explicitly state the three pillars for successful foundational data in a ServiceNow CMDB, which",
          "are designed to operationalize and maintain the health of the Configuration Management Database (CMDB).",
        ],
        correct: [0],
        explanation: "The correct answer is: to success. (Choose 3). ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "sc_5",
        domain: "General CIS-DF",
        type: "single",
        question: "You have 20 servers being part of a CMDB Group (Servers 1 -20). Five servers have duplicate server records.",
        options: [
          "Given the following information, what will the Correctness scorecard non-duplicate metric display for the",
          "group after the scorecard is executed: Server 1-4 has duplicate records, and the duplicate records do not have",
          "the discovery source field populated, Server 5 has a duplicate record, and both records have the discovery",
          "source field populated. The remaining servers do not have duplicate records.",
          "lica",
          "Non-Duplicate CIs",
        ],
        correct: [0],
        explanation: "The correct answer is: Given the following information, what will the Correctness scorecard non-duplicate metric display for the. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "sc_6",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A CSDM Governance team is reviewing the maturation of their Service Delivery alignment. Which CSDM Data",
        options: [
          "Foundations Dashboard tab monitors the critical metric “Application Services with ‘Consumes::Consumed By‘",
          "Relationship to Business Application“?",
          "Walk",
          "Foundation",
          "The critical metric “Application Services with ‘Consumes::Consumed By‘ Relationship to Business",
          "Application“ is monitored under the Crawl tab of the CSDM Data Foundations Dashboard.",
        ],
        correct: [0],
        explanation: "The correct answer is: Foundations Dashboard tab monitors the critical metric “Application Services with ‘Consumes::Consumed By‘. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "sc_7",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "A CMDB Administrator is working on the CMDB Health Dashboard. They need to monitor a specific group of",
        options: [
          "servers but want to use existing encoded queries to define which servers belong to this custom monitoring",
          "view. Which artifact must the administrator create to define this scope?",
          "Metric Definition",
          "CMDB",
          "Health Inclusion Rule",
          "Dynamic CI Group",
        ],
        correct: [0],
        explanation: "The correct answer is: servers but want to use existing encoded queries to define which servers belong to this custom monitoring. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "sc_8",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "In the context of monitoring CMDB Health within the Completeness Scorecard, which of the following field",
        options: [
          "categories is purely for visibility and does not enforce any database constraints or cause errors during record",
          "creation if left unpopulated?",
          "This document is...",
          "Recommended",
          "Field",
          "Dictionary Override Fields",
        ],
        correct: [0],
        explanation: "The correct answer is: categories is purely for visibility and does not enforce any database constraints or cause errors during record. The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "sc_9",
        domain: "CSDM & Lifecycle",
        type: "multiple",
        question: "According to CSDM principles, which of the following is true regarding Business Applications? (Select 2)",
        options: [
          "folio",
          "applica",
          "logical",
          "ional",
          "Inciden",
          "oblem",
        ],
        correct: [0],
        explanation: "The correct answer is: folio. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "sc_10",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which CSDM component represents a collection of services, is used by Service Portfolio Management (SPM)",
        options: [
          "and Customer Service Management (CSM), and is operational and available for selection in ITSM processes",
          "(Incident, Problem, Change)?",
          "Offe",
          "Technology Management Service Offering",
          "Business Capability",
          "Business Application",
        ],
        correct: [0],
        explanation: "The correct answer is: and Customer Service Management (CSM), and is operational and available for selection in ITSM processes. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "sc_11",
        domain: "Ingest – Discovery",
        type: "single",
        question: "When running ServiceNow Discovery, the system relies on a prioritized sequence of attributes to uniquely",
        options: [
          "identify CIs. What are the three primary phases that occur after the initial Scan Phase in the ServiceNow",
          "Discovery process? (Select 3)",
          "Deployment Phase",
          "Attestation Phase",
          "ifica",
          "Iden",
        ],
        correct: [0],
        explanation: "The correct answer is: identify CIs. What are the three primary phases that occur after the initial Scan Phase in the ServiceNow. ServiceNow offers multiple discovery methods: Discovery (agentless, IP-based horizontal scanning), Agent Client Collector/ACC (agent-based for secure/intermittent environments), Service Mapping (maps application services to infrastructure), and Service Graph Connectors (pre-built integrations from the ServiceNow Store for third-party data sources)."
      },
      {
        id: "sc_12",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which statement correctly describes the nature of the Service Delivery domain in CSDM?",
        options: [
          "Its tables are used exclusively by Customer Service Management (CSM).",
          "It includes Business Applications and Business Capabilities.",
          "It focuses on the financial lifecycle of assets.",
          "able",
          "Technolog",
          "Managemen",
        ],
        correct: [0],
        explanation: "The correct answer is: Its tables are used exclusively by Customer Service Management (CSM).. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "sc_13",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "This document is... What is the main recommendation regarding the management of CI life cycle status fields to avoid data",
        options: [
          "inconsistency?",
          "All status fields (Legacy and CSDM) should be used simultaneously.",
          "Only new CSDM fields (Life Cycle Stage and Status) should be used.",
          "Operational Status always has higher priority than Install Status.",
          "legac",
          "field",
        ],
        correct: [0],
        explanation: "The correct answer is: inconsistency?. CI lifecycle uses a two-tier model: Stage (high-level like Operational, End of Life) stored in life_cycle_stage, and Status (granular like In Use, In Maintenance) stored in life_cycle_stage_status. The life_cycle_mapping table maps legacy status values to CSDM lifecycle pairs. life_cycle_object determines available statuses by CI type."
      },
      {
        id: "sc_14",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "A CMDB Implementer is using Import Sets and Transform Maps to load CI data from a CSV file. If the",
        options: [
          "implementer fails to add the recommended onBefore script to the Transform Map, what is the resulting risk",
          "when the transform map is run?",
          "This document is...",
          "The imported records will be automatically marked as Stale because the sys_updated_on field will be",
          "empty.",
          "The import will fail because mandatory fields in the CI record will not be automatically bypassed.",
        ],
        correct: [0],
        explanation: "The correct answer is: implementer fails to add the recommended onBefore script to the Transform Map, what is the resulting risk. The Identification and Reconciliation Engine (IRE) prevents duplicate CIs and manages data from multiple sources. It uses Identification Rules (match criteria for finding existing CIs), Reconciliation Rules (determine which source takes precedence for each attribute), and processes reclassification (Upgrade: parent to child class, Downgrade: child to parent, Switch: different branch)."
      },
      {
        id: "sc_15",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "What is the purpose of setting a specific CI class as a Principal Class in the CI Class Manager?",
        options: [
          "appea",
          "Config",
          "ence",
          "field",
          "ITSM",
          "implif",
        ],
        correct: [0],
        explanation: "The correct answer is: appea. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "sc_16",
        domain: "General CIS-DF",
        type: "single",
        question: "Which application workspace centralizes the management of configuration data, includes features like the",
        options: [
          "Unified Map, CMDB 360 view, and acts as the access point for resolving de-duplication tasks and CMDB",
          "Health issues?",
          "Service Operations Workspace",
          "Service Mapping Workspace",
          "CMDB",
          "pace",
        ],
        correct: [0],
        explanation: "The correct answer is: Unified Map, CMDB 360 view, and acts as the access point for resolving de-duplication tasks and CMDB. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "sc_17",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "Which of the following describes the key characteristic of an Application Service (Service Instance) according to",
        options: [
          "CSDM principles?",
          "ional",
          "ance",
          "applica",
          "deplo",
          "pecific",
        ],
        correct: [0],
        explanation: "The correct answer is: CSDM principles?. The Common Service Data Model (CSDM) is ServiceNow's standard for organizing service-related data in the CMDB. It defines domains (Design, Manage Technical Services, Sell/Consume, Foundation Data) and maturity stages (Crawl, Walk, Run, Fly). Key elements include Business Services, Application Services, Technical Services, Service Offerings, and Information Objects."
      },
      {
        id: "sc_18",
        domain: "Insight – Query & Visualization",
        type: "single",
        question: "Which set of roles are introduced specifically for utilizing the Data Manager functionality in CMDB Workspace?",
        options: [
          "′ sn_cmdb.cmdb_user",
          "′ and",
          "′ sn_cmdb.cmdb_editor",
          "′ itil",
          "′ and",
          "′ cmdb_admin",
        ],
        correct: [0],
        explanation: "The correct answer is: ′ sn_cmdb.cmdb_user. CMDB Data Manager automates CI lifecycle governance through policies: Attestation (confirm CI still exists), Data Certification (validate specific attribute values), Archive (move stale CIs), and Retirement (end-of-life CIs). Policies generate tasks assigned to class owners or designated groups. The CI Class Manager designates group ownership."
      },
      {
        id: "sc_19",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "In the CMDB Query Builder, what is the default relationship level search when linking two CI classes (e.g.,",
        options: [
          "Computer to Mass Storage Device) if no modification is made?",
          "This document is...",
          "All levels (all upstream and downstream connections).",
          "Only Dependent Relationships.",
          "connec",
          "Second level relationships (indirectly related).",
        ],
        correct: [0],
        explanation: "The correct answer is: Computer to Mass Storage Device) if no modification is made?. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "sc_20",
        domain: "Insight – Query & Visualization",
        type: "single",
        question: "Which specific feature of the CMDB Query Builder is utilized when a query needs to analyze service topology",
        options: [
          "(such?e which servers are running a specific Tomcat WAR) and integrate that topology result with",
          "infrastructure attributes?",
          "Hierarchical Query",
          "Non-CMDB Tables",
          "Simple Query",
          "Combina",
        ],
        correct: [0],
        explanation: "The correct answer is: (such?e which servers are running a specific Tomcat WAR) and integrate that topology result with. CMDB Query Builder creates complex queries across CI classes and relationships. NLQ (Natural Language Query) allows querying in plain English. Unified Map/Dependency Views visualize CI relationships and service compositions. CMDB Workspace provides centralized management with tabs for CMDB 360, Insights, and Management."
      },
      {
        id: "sc_21",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "When configuring a new Orphan rule using CI Class Manager, which aspect of the CI is analyzed to determine",
        options: [
          "if the CI is considered an orphan?",
          "CIs whose Discovery Source field is set to ‘None‘.",
          "main",
          "Asset records with an empty Hardware Status field.",
          "CIs that fail all configured Scripted Audits.",
          "Correct Answer",
        ],
        correct: [0],
        explanation: "The correct answer is: if the CI is considered an orphan?. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "sc_22",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "This document is... A CMDB Administrator is configuring a new custom class to extend the Application [cmdb_ci_appl] table.",
        options: [
          "Before creating the new class, what is the leading practice recommended by ServiceNow?",
          "iceNo",
          "CMDB",
          "Model",
          "applica",
          "check",
        ],
        correct: [0],
        explanation: "The correct answer is: Before creating the new class, what is the leading practice recommended by ServiceNow?. CMDB uses a hierarchical table structure where cmdb_ci is the base table. Subclasses inherit parent attributes and add specialized fields. Principal Classes appear in CI reference fields across the platform. CI Class Manager manages class properties, attributes (Own vs Inherited), and group ownership. Custom classes should extend the closest existing parent to minimize technical debt."
      },
      {
        id: "sc_23",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "In the CMDB Health Dashboard, what function is served by configuring a Health Inclusion Rule?",
        options: [
          "This document is...",
          "It prevents the IRE from creating duplicates during data import.",
          "It enables the CMDB to calculate the Compliance Scorecard Audits.",
          "It automatically generates remediation tasks for failing CIs.",
          "hich",
          "incl",
        ],
        correct: [0],
        explanation: "The correct answer is: This document is.... The CMDB Health Dashboard provides three core KPIs: Correctness (measures staleness, duplicates, and orphans), Completeness (measures required and recommended field population), and Compliance (measures adherence to audit policies). Health scores are generated by scheduled jobs that must be activated. Health Inclusion Rules can limit which CIs are evaluated for specific metrics."
      },
      {
        id: "sc_24",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "The CMDB Data Manager provides several policy types to automate and govern the CI lifecycle. Which policy",
        options: [
          "type is defined as conducting regular processes to validate the correctness and completeness of CI data?",
          "Retire",
          "Archive",
          "Attest",
          "This document is...",
          "This document is...",
        ],
        correct: [0],
        explanation: "The correct answer is: type is defined as conducting regular processes to validate the correctness and completeness of CI data?. CMDB Data Manager automates CI lifecycle governance through policies: Attestation (confirm CI still exists), Data Certification (validate specific attribute values), Archive (move stale CIs), and Retirement (end-of-life CIs). Policies generate tasks assigned to class owners or designated groups. The CI Class Manager designates group ownership."
      },
      {
        id: "sc_26",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "In IntegrationHub ETL, where is raw third-party data stored before being transformed by RTE?",
        options: [
          "CMDB tables",
          "able",
          "Choice lists",
          "MID Server logs",
          "Correct:",
          "Option B: Import Set staging tables",
        ],
        correct: [0],
        explanation: "The correct answer is: CMDB tables. ServiceNow CIS-DF (Certified Implementation Specialist - Data Foundations) covers CMDB architecture, CSDM alignment, data quality governance, discovery methods, and integration best practices. Key focus areas include the CMDB Health Dashboard, Data Manager policies, IRE processing, and CI class management."
      },
      {
        id: "sc_27",
        domain: "General CIS-DF",
        type: "single",
        question: "Why are coalesce fields ignored when the CMDBTransformUtil API is used?",
        options: [
          "Because coalesce fields are deprecated",
          "Because the API forces insert-only operations",
          "Beca",
          "ifica",
          "Because transform maps cannot run scripts and coalesce simultaneously",
        ],
        correct: [0],
        explanation: "C. Because the IRE handles identification instead The CMDBTransformUtil API leverages the Identification and Reconciliation Engine (IRE) for CMDB data ingestion. In traditional transform maps, coalesce fields are used to determine whether to update an existing record or insert a new one. However, when using CMDBTransformUtil, this logic is bypassed because IRE performs identification and reconciliation based on CI identifiers and reconciliation rules. This ensures consistency, prevents duplicate"
      }
    ]
  }
,
  "dumpsbase-v902": {
    name: "DumpsBase V9.02 (16 Questions)",
    questions: [
      {
        id: "db_7",
        domain: "Govern – Health & Dashboard",
        type: "multiple",
        question: "A Configuration Management Process Owner is preparing solution options for ingesting custom CIs into the CMDB. The solution must align with best practices, minimize future technical debt, and ensure upgrade compliance. Which solutions accomplish this? (Choose 2 options)",
        options: [
          "Service Graph Connectors from the ServiceNow Store",
          "IntegrationHub ETL with IRE processing",
          "Direct table inserts via GlideRecord without IRE",
          "Manual CSV imports bypassing transform maps",
        ],
        correct: [0, 1],
        explanation: "Service Graph Connectors from the Store are pre-built and upgrade-safe, and IntegrationHub ETL with IRE processing ensures proper identification and reconciliation. Direct GlideRecord inserts and manual CSV imports bypass IRE, creating technical debt through potential duplicates and unauthorized data."
      },
      {
        id: "db_10",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A development team needs to store information that will be used to satisfy audits for an application holding customer personal data (PII and PCI). Where in the CSDM should the development team store this information?",
        options: [
          "Business Application record",
          "Technical Service record",
          "Information Object",
          "Service Offering record",
        ],
        correct: [2],
        explanation: "Information Objects in CSDM are used to represent data that applications process, store, or transmit. For PII/PCI compliance, the Information Object captures the data classification and compliance requirements, linking them to the business applications and services that handle this sensitive data."
      },
      {
        id: "db_12",
        domain: "Govern – Health & Dashboard",
        type: "multiple",
        question: "A CMDB Administrator is evaluating whether to monitor the metrics provided on the CMDB Data Foundations Dashboard. Which benefits support the decision to continually monitor the results on this dashboard? (Choose 2 options)",
        options: [
          "Track CSDM adoption maturity over time",
          "Monitor real-time server performance",
          "Identify gaps in service-to-infrastructure mapping",
          "Track user login activity",
        ],
        correct: [0, 2],
        explanation: "The CMDB Data Foundations Dashboard helps track CSDM adoption maturity (showing progress through Crawl, Walk, Run, Fly stages) and identify gaps in service-to-infrastructure mapping (e.g., services without owners, applications without technical services). It does not monitor server performance or user activity."
      },
      {
        id: "db_14",
        domain: "Govern – Health & Dashboard",
        type: "single",
        question: "A CMDB Configuration Manager is reviewing metrics on the CMDB Health Dashboard Correctness Scorecard for the Server class (60,000 servers). Duplicate metric: 59,000/60,000. Orphan metric: 45,000/50,000. Which configuration explains the difference in scope (60,000 vs 50,000)?",
        options: [
          "The Duplicate metric has a Health Inclusion rule for Server",
          "The Server class has fewer orphan rules",
          "The Duplicate metric evaluates all CIs while Orphan uses a CMDB Group",
          "The Orphan metric has a Health Inclusion rule configured for the Server class",
        ],
        correct: [3],
        explanation: "The difference in evaluated CIs (60,000 vs 50,000) is because the Orphan metric has a Health Inclusion rule configured that limits which Server CIs are evaluated. Health Inclusion rules filter the scope of CIs evaluated for a specific health metric, resulting in only 50,000 of the 60,000 servers being assessed for orphan status."
      },
      {
        id: "db_19",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Different stakeholders listed several use cases they expect over time. Which use case requires information objects?",
        options: [
          "Basic CI discovery and inventory",
          "Service-aware CMDB with application mapping",
          "Data privacy compliance requiring tracking of PII/PCI data across applications",
          "Simple change management with CI impact analysis",
        ],
        correct: [2],
        explanation: "Information Objects in CSDM represent the data that applications process, store, or transmit. They are specifically required when organizations need to track data privacy compliance (PII, PCI, HIPAA), understand data flows across systems, and satisfy audit requirements. This is a higher CSDM maturity requirement (Fly stage)."
      },
      {
        id: "db_21",
        domain: "Ingest – Discovery",
        type: "single",
        question: "The CMDB team has integrated discovered infrastructure data, referenced non-discoverable data, and made the CMDB service-aware using Service Mapping. Which field on an Incident form is automatically populated after a CI is selected that references an appropriate support group?",
        options: [
          "Category",
          "Assignment Group",
          "Priority",
          "Caller",
        ],
        correct: [1],
        explanation: "When a CI is selected on an Incident form and that CI has an appropriate support group referenced (via the Support Group field on the CI), the Assignment Group field is automatically populated. This is a key benefit of a service-aware CMDB - it streamlines incident routing."
      },
      {
        id: "db_22",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A CMDB Administrator is implementing Vulnerability Response and needs to ensure customers have enough context to estimate risk and set task priorities. Which Get Well Playbook from the CSDM Data Foundations Dashboard helps with this?",
        options: [
          "Services Have Owners Identified",
          "Application Services Connected to Infrastructure",
          "Business Applications Have Application Services",
          "Business Criticality Assigned to Services",
        ],
        correct: [1],
        explanation: "The 'Application Services Connected to Infrastructure' playbook ensures that application services are properly mapped to their underlying infrastructure CIs. This is essential for Vulnerability Response because it provides the context needed to understand which services and business processes are affected by infrastructure vulnerabilities."
      },
      {
        id: "db_24",
        domain: "Govern – Health & Dashboard",
        type: "multiple",
        question: "A CMDB Administrator wants to run the 'Services Have Owners Identified' Get Well Playbook. Which remediation plays would be used? (Choose 2 options)",
        options: [
          "Fix Data - update owner fields on service records",
          "Report Data - generate ownership compliance reports",
          "Analyze Data - identify services without owners",
          "Govern Data - create ongoing ownership policies",
        ],
        correct: [0, 2],
        explanation: "The Get Well Playbook remediation typically involves 'Analyze Data' (identifying which services lack owners) and 'Fix Data' (actually updating the owner fields on service records). This combination identifies the gap and then provides the corrective action."
      },
      {
        id: "db_27",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "A CMDB Administrator needs to import external data into the CMDB. The IRE must not be bypassed. What is the recommended method utilizing the Identification and Reconciliation API?",
        options: [
          "Direct GlideRecord insert to cmdb_ci tables",
          "Import Sets with Transform Maps using CMDBTransformUtil",
          "REST API POST directly to CI tables",
          "Scheduled CSV imports without transform maps",
        ],
        correct: [1],
        explanation: "Import Sets with Transform Maps using CMDBTransformUtil is the recommended method because CMDBTransformUtil ensures the data is processed through the IRE (Identification and Reconciliation Engine). This prevents duplicate CIs and ensures proper reconciliation. Direct GlideRecord inserts and REST POSTs bypass IRE."
      },
      {
        id: "db_31",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Duplicate CIs found: one from manual import (has accurate relationship to critical app), one from discovery (has latest IP). How does the Administrator use the Duplicate CI Remediator?",
        options: [
          "Select the discovered CI as the authoritative record and merge relationship data from the imported CI",
          "Delete both CIs and recreate from scratch",
          "Keep only the manually imported CI",
          "Keep only the discovered CI without merging",
        ],
        correct: [0],
        explanation: "The Duplicate CI Remediator allows selecting one CI as the authoritative record and merging selected attributes/relationships from the other. The best approach is to keep the discovered CI (with current IP data) as authoritative and merge the critical application relationship from the imported CI, combining the best data from both records."
      },
      {
        id: "db_32",
        domain: "Configuration – Classes & Tables",
        type: "single",
        question: "The CMDB Configuration Manager is using CI Class Manager to define group ownership and needs to leverage the ownership value. When creating a CMDB Data Manager policy, which group reference field should be set?",
        options: [
          "Class Owner Group",
          "Support Group",
          "Assignment Group",
          "Approval Group",
        ],
        correct: [0],
        explanation: "When the CI Class Manager defines group ownership for CI classes, the CMDB Data Manager policy should reference the Class Owner Group. This ensures that governance tasks generated by CMDB Data Manager policies are assigned to the group designated as the class owner in the CI Class Manager."
      },
      {
        id: "db_35",
        domain: "Ingest – Discovery",
        type: "single",
        question: "Recently imported Server records are reclassified into Linux Server and Windows Server classes after discovery. Which reclassification operation occurs?",
        options: [
          "Switch",
          "Downgrade",
          "Upgrade",
          "Merge",
        ],
        correct: [2],
        explanation: "When Server CIs are reclassified to more specific classes like Linux Server or Windows Server, this is an Upgrade reclassification. An upgrade moves a CI from a parent class to a more specific child class in the hierarchy (Server -> Linux Server), adding more specialized attributes."
      },
      {
        id: "db_36",
        domain: "Ingest – IRE & Integration",
        type: "single",
        question: "Which is a purpose or requirement of CMDB Data Manager in ServiceNow?",
        options: [
          "To automate CI lifecycle governance through policies",
          "To discover new CIs on the network",
          "To create CI relationship maps",
          "To generate financial reports for assets",
        ],
        correct: [0],
        explanation: "CMDB Data Manager's primary purpose is to automate CI lifecycle governance through configurable policies. It supports attestation (confirm CI exists), data certification (validate attributes), retirement, and archival policies, enabling automated task creation and assignment for CI governance."
      },
      {
        id: "db_37",
        domain: "Ingest – Discovery",
        type: "single",
        question: "A Platform Data Owner wants to use CMDB 360/Multisource CMDB but doesn't have the ITOM Discovery license. What can the Data Owner do?",
        options: [
          "Purchase the ITOM Discovery license to enable CMDB 360",
          "Use reconciliation rules without CMDB 360 since basic reconciliation is available without the ITOM license",
          "Import data directly without any reconciliation",
          "Use Service Graph Connectors as a complete replacement",
        ],
        correct: [1],
        explanation: "Basic reconciliation rules (authorization and priority rules within IRE) are available without the ITOM Discovery license. CMDB 360/Multisource CMDB provides enhanced UI and management features but the fundamental reconciliation capability works independently. The Data Owner can still manage source precedence through standard reconciliation rules."
      },
      {
        id: "db_38",
        domain: "CSDM & Lifecycle",
        type: "single",
        question: "A Platform Owner is mapping production line monitoring systems to CSDM 5. Which CSDM 5 domain applies?",
        options: [
          "Design domain",
          "Manage Technical Services domain",
          "Sell/Consume domain",
          "Foundation Data domain",
        ],
        correct: [1],
        explanation: "Production line monitoring systems are technical operational components that support business operations. In CSDM 5, the 'Manage Technical Services' domain covers the technical infrastructure and monitoring systems that deliver and support business services, making it the appropriate domain for production line monitoring."
      },
      {
        id: "db_39",
        domain: "General CIS-DF",
        type: "multiple",
        question: "A CMDB Administrator wants to create a CMDB query to find all databases in Seattle connected to application services, including incidents. Which actions are needed? (Choose 2 options)",
        options: [
          "Add a starting node for Database CI class with a filter for location = Seattle",
          "Add a joined query node for Application Service with the Runs on relationship",
          "Add a related entry for Incident records linked to the databases",
          "Create the query using CMDB Query Builder with a combination query type",
        ],
        correct: [0, 2],
        explanation: "To build this query in CMDB Query Builder: 1) Add a starting node for the Database CI class with a location filter for Seattle, and 2) Add a related entry for Incident records linked to those databases. The CMDB Query Builder supports combining CI queries with related task records like Incidents."
      }
    ]
  }
};