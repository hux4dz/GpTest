export type Regulation = 'NIS2' | 'CRA' | 'GDPR' | 'ISO27001';

export interface Requirement {
    id: string;
    regulation: Regulation;
    article: string;
    title: string;
    description: string;
    type: 'process' | 'technical' | 'documentation';
    applicableTo?: ('hardware' | 'software' | 'service')[]; // If not specified, applies to all
}

// Helper function to filter requirements by product type
export function getRequirementsForProductType(
    requirements: Requirement[],
    productType: 'hardware' | 'software' | 'service'
): Requirement[] {
    return requirements.filter(req => {
        // If applicableTo is not specified, requirement applies to all product types
        if (!req.applicableTo || req.applicableTo.length === 0) {
            return true;
        }
        // Otherwise, check if product type is in the applicableTo list
        return req.applicableTo.includes(productType);
    });
}

export const CRA_REQUIREMENTS: Requirement[] = [
    {
        id: 'cra-1',
        regulation: 'CRA',
        article: 'Annex I, Part I',
        title: 'Security by Design (Default Config)',
        description: 'Ensure the product is delivered with a secure default configuration, including the possibility to reset the product to its original state.',
        type: 'technical',
        applicableTo: ['hardware', 'software'] // Not applicable to pure services
    },
    {
        id: 'cra-2',
        regulation: 'CRA',
        article: 'Annex I, Part I',
        title: 'Access Control',
        description: 'Protect against unauthorised access by appropriate control mechanisms, including but not limited to authentication, identity or access management systems.',
        type: 'technical'
    },
    {
        id: 'cra-3',
        regulation: 'CRA',
        article: 'Annex I, Part I',
        title: 'Data Confidentiality',
        description: 'Protect the confidentiality of stored, transmitted or otherwise processed data, personal or other, such as by encrypting relevant data at rest or in transit by state of the art mechanisms.',
        type: 'technical'
    },
    {
        id: 'cra-4',
        regulation: 'CRA',
        article: 'Annex I, Part I',
        title: 'Data Integrity',
        description: 'Protect the integrity of stored, transmitted or otherwise processed data, commands, programs and configuration against any manipulation or modification not authorised by the user.',
        type: 'technical'
    },
    {
        id: 'cra-5',
        regulation: 'CRA',
        article: 'Annex I, Part I',
        title: 'Minimize Attack Surface',
        description: 'Minimize their own negative impact on the availability of services provided by other devices or networks.',
        type: 'technical',
        applicableTo: ['hardware', 'software']
    },
    {
        id: 'cra-6',
        regulation: 'CRA',
        article: 'Annex I, Part I',
        title: 'Minimize Vulnerabilities',
        description: 'Reduce the impact of an incident using appropriate exploitation mitigation mechanisms and techniques.',
        type: 'technical',
        applicableTo: ['hardware', 'software']
    },
    {
        id: 'cra-7',
        regulation: 'CRA',
        article: 'Annex I, Part II',
        title: 'SBOM (Software Bill of Materials)',
        description: 'Identify and document components contained in the product with digital elements, including by drawing up a software bill of materials in a commonly used and machine-readable format covering at least the top-level dependencies of the product.',
        type: 'documentation',
        applicableTo: ['software'] // Primarily for software
    },
    {
        id: 'cra-8',
        regulation: 'CRA',
        article: 'Annex I, Part II',
        title: 'Security Documentation',
        description: 'Provide clear and comprehensive instructions, information and warnings to the user, in a form that is easily understandable.',
        type: 'documentation'
    },
    {
        id: 'cra-9',
        regulation: 'CRA',
        article: 'Article 10',
        title: 'Vulnerability Handling Policy',
        description: 'Manufacturers shall put in place compliant vulnerability handling processes to ensure that vulnerabilities are addressed for the expected product lifetime (min 5 years).',
        type: 'process',
        applicableTo: ['hardware', 'software']
    },
    {
        id: 'cra-10',
        regulation: 'CRA',
        article: 'Article 11',
        title: 'Automatic Security Updates',
        description: 'Ensure that vulnerabilities can be addressed through security updates, including, where applicable, automatic updates and the notification of available updates to users.',
        type: 'technical',
        applicableTo: ['hardware', 'software']
    },
    {
        id: 'cra-11',
        regulation: 'CRA',
        article: 'Article 13',
        title: 'CE Marking',
        description: 'Products with digital elements shall bear the CE marking to indicate conformity with the requirements set out in this Regulation.',
        type: 'documentation',
        applicableTo: ['hardware', 'software']
    },
    {
        id: 'cra-12',
        regulation: 'CRA',
        article: 'Article 14',
        title: 'EU Declaration of Conformity',
        description: 'The EU declaration of conformity shall state that the product with digital elements concerned meets the requirements laid down in this Regulation.',
        type: 'documentation',
        applicableTo: ['hardware', 'software']
    }
];

export const NIS2_REQUIREMENTS: Requirement[] = [
    {
        id: 'nis2-1',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Risk Analysis & InfoSec Policy',
        description: 'Policies on risk analysis and information system security.',
        type: 'process'
    },
    {
        id: 'nis2-2',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Incident Handling',
        description: 'Processes for handling incidents (prevention, detection, and response to incidents).',
        type: 'process'
    },
    {
        id: 'nis2-3',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Business Continuity',
        description: 'Business continuity, such as backup management and disaster recovery, and crisis management.',
        type: 'process'
    },
    {
        id: 'nis2-4',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Supply Chain Security',
        description: 'Supply chain security, including security-related aspects concerning the relationships between each entity and its direct suppliers or service providers.',
        type: 'process'
    },
    {
        id: 'nis2-5',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Security in Acquisition & Development',
        description: 'Security in network and information systems acquisition, development and maintenance, including vulnerability handling and disclosure.',
        type: 'process'
    },
    {
        id: 'nis2-6',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Access Control Policies',
        description: 'Policies and procedures to assess the effectiveness of cybersecurity risk-management measures.',
        type: 'process'
    },
    {
        id: 'nis2-7',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Cryptography & Encryption',
        description: 'Policies and procedures regarding the use of cryptography and, where appropriate, encryption.',
        type: 'technical'
    },
    {
        id: 'nis2-8',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Human Resources Security',
        description: 'Human resources security, access control policies and asset management.',
        type: 'process'
    },
    {
        id: 'nis2-9',
        regulation: 'NIS2',
        article: 'Article 21',
        title: 'Multi-Factor Authentication',
        description: 'Use of multi-factor authentication or continuous authentication solutions, secured voice, video and text communications and secured emergency communication systems.',
        type: 'technical'
    },
    {
        id: 'nis2-10',
        regulation: 'NIS2',
        article: 'Article 23',
        title: 'Incident Reporting (24h)',
        description: 'Early warning notification within 24 hours of becoming aware of a significant incident.',
        type: 'process'
    },
    {
        id: 'nis2-11',
        regulation: 'NIS2',
        article: 'Article 23',
        title: 'Incident Notification (72h)',
        description: 'Incident notification within 72 hours after becoming aware, updating the early warning.',
        type: 'process'
    },
    {
        id: 'nis2-12',
        regulation: 'NIS2',
        article: 'Article 20',
        title: 'Management Accountability',
        description: 'Members of management bodies shall be required to approve the cybersecurity risk-management measures and shall be liable for infringements.',
        type: 'process'
    }
];

export const GDPR_REQUIREMENTS: Requirement[] = [
    {
        id: 'gdpr-1',
        regulation: 'GDPR',
        article: 'Article 5',
        title: 'Lawfulness, Fairness and Transparency',
        description: 'Personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject.',
        type: 'process'
    },
    {
        id: 'gdpr-2',
        regulation: 'GDPR',
        article: 'Article 5',
        title: 'Purpose Limitation',
        description: 'Personal data shall be collected for specified, explicit and legitimate purposes and not further processed in a manner incompatible with those purposes.',
        type: 'process'
    },
    {
        id: 'gdpr-3',
        regulation: 'GDPR',
        article: 'Article 5',
        title: 'Data Minimisation',
        description: 'Personal data shall be adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed.',
        type: 'process'
    },
    {
        id: 'gdpr-4',
        regulation: 'GDPR',
        article: 'Article 5',
        title: 'Accuracy',
        description: 'Personal data shall be accurate and, where necessary, kept up to date; every reasonable step must be taken to ensure that inaccurate data are erased or rectified without delay.',
        type: 'process'
    },
    {
        id: 'gdpr-5',
        regulation: 'GDPR',
        article: 'Article 5',
        title: 'Storage Limitation',
        description: 'Personal data shall be kept in a form which permits identification of data subjects for no longer than is necessary.',
        type: 'process'
    },
    {
        id: 'gdpr-6',
        regulation: 'GDPR',
        article: 'Article 5',
        title: 'Integrity and Confidentiality',
        description: 'Personal data shall be processed in a manner that ensures appropriate security, including protection against unauthorised or unlawful processing and against accidental loss, destruction or damage.',
        type: 'technical'
    },
    {
        id: 'gdpr-7',
        regulation: 'GDPR',
        article: 'Article 13-14',
        title: 'Information to Data Subjects',
        description: 'Provide clear and comprehensive information to data subjects about data processing activities.',
        type: 'documentation'
    },
    {
        id: 'gdpr-8',
        regulation: 'GDPR',
        article: 'Article 15-22',
        title: 'Data Subject Rights',
        description: 'Implement mechanisms to handle data subject rights (access, rectification, erasure, portability, objection).',
        type: 'process'
    },
    {
        id: 'gdpr-9',
        regulation: 'GDPR',
        article: 'Article 25',
        title: 'Data Protection by Design',
        description: 'Implement appropriate technical and organisational measures to ensure data protection principles are integrated into processing activities.',
        type: 'technical'
    },
    {
        id: 'gdpr-10',
        regulation: 'GDPR',
        article: 'Article 30',
        title: 'Records of Processing Activities',
        description: 'Maintain records of all processing activities under your responsibility.',
        type: 'documentation'
    },
    {
        id: 'gdpr-11',
        regulation: 'GDPR',
        article: 'Article 32',
        title: 'Security of Processing',
        description: 'Implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk (encryption, pseudonymisation, etc.).',
        type: 'technical'
    },
    {
        id: 'gdpr-12',
        regulation: 'GDPR',
        article: 'Article 33-34',
        title: 'Data Breach Notification',
        description: 'Notify supervisory authority within 72 hours of becoming aware of a personal data breach, and communicate to data subjects when required.',
        type: 'process'
    },
    {
        id: 'gdpr-13',
        regulation: 'GDPR',
        article: 'Article 35',
        title: 'Data Protection Impact Assessment',
        description: 'Carry out a DPIA when processing is likely to result in a high risk to the rights and freedoms of individuals.',
        type: 'documentation'
    },
    {
        id: 'gdpr-14',
        regulation: 'GDPR',
        article: 'Article 37-39',
        title: 'Data Protection Officer',
        description: 'Designate a DPO where required and ensure they can perform their tasks independently.',
        type: 'process'
    }
];

export const ISO27001_REQUIREMENTS: Requirement[] = [
    {
        id: 'iso27001-1',
        regulation: 'ISO27001',
        article: 'A.5',
        title: 'Information Security Policies',
        description: 'Establish, implement, maintain and continually improve an information security policy approved by management.',
        type: 'documentation'
    },
    {
        id: 'iso27001-2',
        regulation: 'ISO27001',
        article: 'A.6',
        title: 'Organization of Information Security',
        description: 'Define and assign information security responsibilities and establish appropriate management framework.',
        type: 'process'
    },
    {
        id: 'iso27001-3',
        regulation: 'ISO27001',
        article: 'A.7',
        title: 'Human Resource Security',
        description: 'Ensure employees and contractors understand their responsibilities and are suitable for their roles.',
        type: 'process'
    },
    {
        id: 'iso27001-4',
        regulation: 'ISO27001',
        article: 'A.8',
        title: 'Asset Management',
        description: 'Identify organizational assets and define appropriate protection responsibilities.',
        type: 'process'
    },
    {
        id: 'iso27001-5',
        regulation: 'ISO27001',
        article: 'A.9',
        title: 'Access Control',
        description: 'Limit access to information and information processing facilities based on business and security requirements.',
        type: 'technical'
    },
    {
        id: 'iso27001-6',
        regulation: 'ISO27001',
        article: 'A.10',
        title: 'Cryptography',
        description: 'Ensure proper and effective use of cryptography to protect the confidentiality, authenticity and/or integrity of information.',
        type: 'technical'
    },
    {
        id: 'iso27001-7',
        regulation: 'ISO27001',
        article: 'A.11',
        title: 'Physical and Environmental Security',
        description: 'Prevent unauthorized physical access, damage and interference to information and information processing facilities.',
        type: 'technical',
        applicableTo: ['hardware'] // More relevant for hardware
    },
    {
        id: 'iso27001-8',
        regulation: 'ISO27001',
        article: 'A.12',
        title: 'Operations Security',
        description: 'Ensure correct and secure operations of information processing facilities.',
        type: 'process'
    },
    {
        id: 'iso27001-9',
        regulation: 'ISO27001',
        article: 'A.13',
        title: 'Communications Security',
        description: 'Ensure the protection of information in networks and its supporting information processing facilities.',
        type: 'technical'
    },
    {
        id: 'iso27001-10',
        regulation: 'ISO27001',
        article: 'A.14',
        title: 'System Acquisition, Development and Maintenance',
        description: 'Ensure that information security is an integral part of information systems across the entire lifecycle.',
        type: 'process'
    },
    {
        id: 'iso27001-11',
        regulation: 'ISO27001',
        article: 'A.15',
        title: 'Supplier Relationships',
        description: 'Ensure protection of the organization\'s assets that is accessible by suppliers.',
        type: 'process'
    },
    {
        id: 'iso27001-12',
        regulation: 'ISO27001',
        article: 'A.16',
        title: 'Information Security Incident Management',
        description: 'Ensure a consistent and effective approach to the management of information security incidents.',
        type: 'process'
    },
    {
        id: 'iso27001-13',
        regulation: 'ISO27001',
        article: 'A.17',
        title: 'Business Continuity Management',
        description: 'Ensure continuity of information security management in adverse situations.',
        type: 'process'
    },
    {
        id: 'iso27001-14',
        regulation: 'ISO27001',
        article: 'A.18',
        title: 'Compliance',
        description: 'Avoid breaches of legal, statutory, regulatory or contractual obligations and security requirements.',
        type: 'documentation'
    }
];

export const ALL_REQUIREMENTS = [
    ...CRA_REQUIREMENTS,
    ...NIS2_REQUIREMENTS,
    ...GDPR_REQUIREMENTS,
    ...ISO27001_REQUIREMENTS
];

export const REGULATION_INFO = {
    CRA: {
        name: 'Cyber Resilience Act',
        description: 'EU regulation for product security',
        color: 'blue',
        icon: '🛡️'
    },
    NIS2: {
        name: 'Network & Information Security 2',
        description: 'EU directive for organizational resilience',
        color: 'emerald',
        icon: '🔒'
    },
    GDPR: {
        name: 'General Data Protection Regulation',
        description: 'EU regulation for data privacy',
        color: 'purple',
        icon: '🔐'
    },
    ISO27001: {
        name: 'ISO/IEC 27001',
        description: 'Information security management standard',
        color: 'amber',
        icon: '📋'
    }
};
