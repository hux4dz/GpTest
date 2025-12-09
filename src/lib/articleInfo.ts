// Article information database - shared across components
export const ARTICLE_INFO: Record<string, { title: string; summary: string; details: string }> = {
    "Annex I, Part I": {
        title: "CRA Annex I, Part I - Essential Cybersecurity Requirements",
        summary: "Core security requirements for products with digital elements",
        details: "This section defines the essential cybersecurity requirements that manufacturers must implement. It covers security by design principles, including secure default configurations, protection against unauthorized access, data confidentiality and integrity, vulnerability mitigation, and minimizing attack surfaces. Products must be designed and developed to ensure an appropriate level of cybersecurity based on the risks."
    },
    "Annex I, Part II": {
        title: "CRA Annex I, Part II - Vulnerability Handling Requirements",
        summary: "Requirements for handling and documenting vulnerabilities",
        details: "Manufacturers must identify and document vulnerabilities and components, including maintaining a Software Bill of Materials (SBOM). They must provide security documentation, handle vulnerabilities effectively throughout the product lifecycle, and ensure security updates can be applied. This includes automatic updates where appropriate and clear communication to users about security matters."
    },
    "Article 10": {
        title: "CRA Article 10 - Reporting Obligations",
        summary: "Requirements for reporting actively exploited vulnerabilities and incidents",
        details: "Manufacturers must report actively exploited vulnerabilities and severe incidents to ENISA within 24 hours of becoming aware. They must also provide regular updates and implement a vulnerability handling process that ensures vulnerabilities are addressed throughout the expected product lifetime (minimum 5 years or the product's expected lifetime, whichever is shorter)."
    },
    "Article 11": {
        title: "CRA Article 11 - Security Updates",
        summary: "Obligations regarding security updates and patches",
        details: "Manufacturers must ensure that security updates are provided for the expected product lifetime. Updates must be provided in a timely manner, be easy to apply, and not adversely affect the functioning of the product. Where applicable, automatic security updates should be implemented, and users must be notified of available updates."
    },
    "Article 13": {
        title: "CRA Article 13 - CE Marking",
        summary: "Requirements for CE marking of products with digital elements",
        details: "Products with digital elements must bear the CE marking to indicate conformity with the Cyber Resilience Act requirements. The CE marking must be affixed visibly, legibly, and indelibly to the product or its data plate. If this is not possible or warranted, it must be affixed to the packaging and accompanying documents."
    },
    "Article 14": {
        title: "CRA Article 14 - EU Declaration of Conformity",
        summary: "Requirements for the EU declaration of conformity",
        details: "Manufacturers must draw up an EU declaration of conformity stating that the product with digital elements meets the requirements of the Cyber Resilience Act. The declaration must contain all necessary information to identify the product and the manufacturer, reference the harmonized standards or other technical specifications used, and be kept for at least 10 years after the product has been placed on the market."
    },
    "Article 21": {
        title: "NIS2 Article 21 - Cybersecurity Risk Management Measures",
        summary: "Technical, operational and organizational measures for cybersecurity",
        details: "Entities must implement appropriate and proportionate technical, operational and organizational measures to manage cybersecurity risks. This includes policies on risk analysis, incident handling, business continuity, supply chain security, security in acquisition and development, access control, asset management, cryptography, human resources security, and multi-factor authentication."
    },
    "Article 23": {
        title: "NIS2 Article 23 - Reporting Obligations",
        summary: "Requirements for reporting significant incidents",
        details: "Entities must notify the relevant CSIRT or competent authority of any significant incident. An early warning must be submitted within 24 hours, followed by an incident notification within 72 hours containing an initial assessment. A final report must be submitted within one month, including a detailed description, severity, impact, and measures taken."
    },
    "Article 20": {
        title: "NIS2 Article 20 - Governance",
        summary: "Management body responsibilities and accountability",
        details: "Members of the management body must approve cybersecurity risk-management measures, oversee their implementation, and can be held liable for infringements. They must participate in training and ensure the entity's cybersecurity approach is appropriate to the risks faced."
    },
    "Article 5": {
        title: "GDPR Article 5 - Principles Relating to Processing",
        summary: "Fundamental principles for processing personal data",
        details: "Personal data must be processed lawfully, fairly, and transparently; collected for specified, explicit and legitimate purposes; adequate, relevant and limited to what is necessary; accurate and kept up to date; kept in a form which permits identification for no longer than necessary; and processed in a manner that ensures appropriate security including protection against unauthorized or unlawful processing."
    },
    "Article 13-14": {
        title: "GDPR Articles 13-14 - Information to be Provided",
        summary: "Transparency requirements when collecting personal data",
        details: "Controllers must provide data subjects with information about the identity of the controller, purposes of processing, legal basis, recipients of data, retention periods, and data subject rights. This information must be provided at the time of collection (Article 13) or within a reasonable period if not obtained directly from the data subject (Article 14)."
    },
    "Article 15-22": {
        title: "GDPR Articles 15-22 - Data Subject Rights",
        summary: "Rights of individuals regarding their personal data",
        details: "Data subjects have the right to access their data (Art. 15), rectification (Art. 16), erasure/'right to be forgotten' (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), and to object to processing (Art. 21). These rights must be facilitated through appropriate technical and organizational measures."
    },
    "Article 25": {
        title: "GDPR Article 25 - Data Protection by Design and by Default",
        summary: "Implementing data protection from the outset",
        details: "Controllers must implement appropriate technical and organisational measures to ensure that, by default, only personal data which are necessary for each specific purpose are processed. This includes the amount of data collected, extent of processing, period of storage, and accessibility. Data protection must be integrated into processing activities and business practices from the design stage."
    },
    "Article 30": {
        title: "GDPR Article 30 - Records of Processing Activities",
        summary: "Documentation requirements for data processing",
        details: "Controllers and processors must maintain records of processing activities under their responsibility. Records must include purposes of processing, categories of data subjects and personal data, recipients, transfers to third countries, retention periods, and security measures. These records must be made available to supervisory authorities upon request."
    },
    "Article 32": {
        title: "GDPR Article 32 - Security of Processing",
        summary: "Technical and organizational security measures",
        details: "Controllers and processors must implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including pseudonymisation and encryption, ensuring confidentiality, integrity, availability and resilience of systems, ability to restore availability and access to data, and regular testing and evaluation of effectiveness."
    },
    "Article 33-34": {
        title: "GDPR Articles 33-34 - Personal Data Breach Notification",
        summary: "Requirements for notifying data breaches",
        details: "Controllers must notify the supervisory authority within 72 hours of becoming aware of a personal data breach, unless unlikely to result in a risk to rights and freedoms (Art. 33). When the breach is likely to result in a high risk, the controller must also communicate the breach to affected data subjects without undue delay (Art. 34)."
    },
    "Article 35": {
        title: "GDPR Article 35 - Data Protection Impact Assessment",
        summary: "Assessing high-risk processing operations",
        details: "When processing is likely to result in a high risk to rights and freedoms, controllers must carry out a Data Protection Impact Assessment (DPIA) before processing. The DPIA must describe the processing, assess necessity and proportionality, assess risks to rights and freedoms, and outline measures to address risks and demonstrate compliance."
    },
    "Article 37-39": {
        title: "GDPR Articles 37-39 - Data Protection Officer",
        summary: "Requirements for appointing and supporting a DPO",
        details: "Public authorities, organizations conducting large-scale monitoring, or processing special categories of data must designate a Data Protection Officer (DPO). The DPO must be independent, have expert knowledge, report to the highest management level, and be provided with necessary resources. The DPO's tasks include monitoring compliance, advising on DPIAs, and acting as a contact point for supervisory authorities."
    },
    "A.5": {
        title: "ISO 27001 A.5 - Information Security Policies",
        summary: "Establishing information security policy framework",
        details: "Management must establish an information security policy that is appropriate to the organization's purpose, includes objectives or provides framework for setting objectives, and includes commitment to satisfy applicable requirements and continual improvement. The policy must be documented, communicated, and available to interested parties as appropriate."
    },
    "A.6": {
        title: "ISO 27001 A.6 - Organization of Information Security",
        summary: "Defining security roles and responsibilities",
        details: "Information security responsibilities must be defined and allocated. This includes establishing a management framework to initiate and control implementation of information security, coordinating security activities across the organization, and ensuring security considerations in project management."
    },
    "A.7": {
        title: "ISO 27001 A.7 - Human Resource Security",
        summary: "Security considerations for personnel",
        details: "Security responsibilities must be addressed before employment (screening), during employment (awareness, training, disciplinary process), and at termination or change of employment (return of assets, removal of access rights). Employees must understand their security responsibilities and be competent to fulfill them."
    },
    "A.8": {
        title: "ISO 27001 A.8 - Asset Management",
        summary: "Identifying and protecting organizational assets",
        details: "Assets associated with information and information processing facilities must be identified and an inventory maintained. Assets must be owned, rules for acceptable use defined, and assets returned upon termination. Information must be classified and labeled according to its importance and sensitivity."
    },
    "A.9": {
        title: "ISO 27001 A.9 - Access Control",
        summary: "Managing access to information and systems",
        details: "Access to information and information processing facilities must be limited based on business and security requirements. This includes user access management, user responsibilities, system and application access control, and ensuring users are aware of their responsibilities for maintaining effective access control."
    },
    "A.10": {
        title: "ISO 27001 A.10 - Cryptography",
        summary: "Proper use of cryptographic controls",
        details: "A policy on the use of cryptographic controls must be developed and implemented. Cryptographic controls must be used to protect the confidentiality, authenticity, and/or integrity of information. Key management must ensure proper generation, storage, archiving, retrieval, distribution, retirement, and destruction of cryptographic keys."
    },
    "A.11": {
        title: "ISO 27001 A.11 - Physical and Environmental Security",
        summary: "Protecting physical premises and equipment",
        details: "Secure areas must be protected by appropriate entry controls. Equipment must be physically protected from security threats and environmental hazards. Security must be applied to off-site equipment, secure disposal or reuse of equipment, and protection of supporting utilities. Clear desk and clear screen policies must be implemented."
    },
    "A.12": {
        title: "ISO 27001 A.12 - Operations Security",
        summary: "Ensuring correct and secure operations",
        details: "Operating procedures must be documented and made available. Change management, capacity management, and separation of development, testing, and operational environments must be implemented. Protection against malware, backups, logging and monitoring, control of operational software, and technical vulnerability management must be established."
    },
    "A.13": {
        title: "ISO 27001 A.13 - Communications Security",
        summary: "Protecting information in networks",
        details: "Network controls must be managed and controlled to protect information in networks and supporting information processing facilities. Security must be maintained in network services, segregation in networks implemented, information transfer policies and procedures established, and confidentiality or non-disclosure agreements used."
    },
    "A.14": {
        title: "ISO 27001 A.14 - System Acquisition, Development and Maintenance",
        summary: "Security in the system lifecycle",
        details: "Information security requirements must be included in requirements for new systems or enhancements. Security must be addressed in application services, development and support processes, system engineering principles, secure development environment, outsourced development, system security testing, and system acceptance testing."
    },
    "A.15": {
        title: "ISO 27001 A.15 - Supplier Relationships",
        summary: "Managing security in supplier relationships",
        details: "Information security requirements must be established and agreed with suppliers. Relevant information security requirements must be addressed in agreements with suppliers. Supply chains must be monitored, reviewed, and audited regularly. Changes to supplier services must be managed, including maintenance of agreed service levels."
    },
    "A.16": {
        title: "ISO 27001 A.16 - Information Security Incident Management",
        summary: "Managing information security incidents",
        details: "Management responsibilities and procedures must be established for a quick, effective, and orderly response to information security incidents. Information security events must be reported through appropriate channels, assessed, and responded to. Knowledge gained from incidents must be used to strengthen and improve security controls."
    },
    "A.17": {
        title: "ISO 27001 A.17 - Business Continuity Management",
        summary: "Ensuring continuity of information security",
        details: "Information security continuity must be embedded in the organization's business continuity management systems. Requirements for information security and continuity must be determined, plans established, tested, and maintained. Information processing facilities must have redundancy to meet availability requirements."
    },
    "A.18": {
        title: "ISO 27001 A.18 - Compliance",
        summary: "Avoiding breaches of legal and contractual obligations",
        details: "All relevant legislative, statutory, regulatory, and contractual requirements must be identified and documented. Intellectual property rights must be protected, records protected, privacy and protection of personal data ensured, and cryptographic controls used in compliance with agreements and legislation. Independent reviews of information security must be conducted."
    }
};
