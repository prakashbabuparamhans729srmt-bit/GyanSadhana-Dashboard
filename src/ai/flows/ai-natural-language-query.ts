'use server';
/**
 * @fileOverview This file defines a Genkit flow for processing natural language queries about the "Gyan Sadhana" dashboard data.
 *
 * - aiNaturalLanguageQuery - A function that handles natural language queries about dashboard data.
 * - AiNaturalLanguageQueryInput - The input type for the aiNaturalLanguageQuery function.
 * - AiNaturalLanguageQueryOutput - The return type for the aiNaturalLanguageQuery function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiNaturalLanguageQueryInputSchema = z
  .string()
  .describe(
    'A natural language query about the "Gyan Sadhana" dashboard data.'
  );
export type AiNaturalLanguageQueryInput = z.infer<
  typeof AiNaturalLanguageQueryInputSchema
>;

const AiNaturalLanguageQueryOutputSchema = z
  .string()
  .describe(
    'A concise AI-generated answer or relevant data snippets based on the query.'
  );
export type AiNaturalLanguageQueryOutput = z.infer<
  typeof AiNaturalLanguageQueryOutputSchema
>;

const dashboardContext = `
The "Gyan Sadhana" dashboard provides comprehensive monitoring of education and research institutions in India. It includes the following data categories:

1.  **Main Metrics**: Total universities/institutions (e.g., 1,123), total students in higher education (e.g., 4.2 crore), research projects (e.g., 78,456), published research papers (e.g., 2,34,567).
2.  **Geographical View**: State-wise breakdown of higher education institutions and student numbers (e.g., Uttar Pradesh: 64 universities, 45 lakh students; Maharashtra: 58 universities, 38 lakh students; Karnataka: 52 universities, 28 lakh students; Bihar: 24 universities, 18 lakh students; Northeast: 18 universities, 5 lakh students).
3.  **Institution-wise Details (Top Institutions)**:
    *   **Fields**: Institution Name, Established Year, Student Count, Faculty Count, Placement (%), NIRF Rank, Status (🟢🟡🔴).
    *   **Examples**: IIT Madras (1959, 10,234 students, 567 faculty, 95% placement, NIRF 1, 🟢), IIT Delhi, IIT Bombay, IIM Ahmedabad, IIM Bangalore, NIT Tiruchirappalli, DU (Delhi University), BHU (Banaras Hindu University).
4.  **Research & Development (R&D) Monitoring**:
    *   **Entities**: ISRO, ICMR, ICAR, CSIR, DRDO, BARC.
    *   **Fields**: Research Institute, Total Projects, Patents Filed, Research Papers Published, Funding (Crores), Status (🟢🟡🔴).
    *   **Examples**: ISRO (234 projects, 89 patents, 1,234 papers, 12,345 Cr funding, 🟢).
5.  **UGC & AICTE - Regulatory Monitoring**:
    *   **Accreditation**: UGC accredited universities (e.g., 987), AICTE accredited institutions (e.g., 10,456).
    *   **Details by Sector**: College/Institution Count, Student Capacity (Lakhs), Admissions (Lakhs), Vacant Seats (Lakhs), Approvals Cancelled (This Year) for UGC, AICTE, Nursing, Pharmacy, Architecture.
    *   **Examples**: AICTE cancelled 234 institution approvals.
6.  **ISRO - Space Mission Status**:
    *   **Historical**: Graph of successful missions over 10 years (e.g., 2017-2026 data).
    *   **Current Missions**: Gaganyaan (2026 launch prep 🟢), Chandrayaan-4 (2027 proposed 🟡), Aditya L-1 (Operational 🟢), Shukra Mission (2028 proposed 🟡).
    *   **Satellite Launches (This Year)**: Planned (e.g., 12), Successful (e.g., 10), Partially Successful (e.g., 1), Failed (e.g., 1).
7.  **Student Admissions & Placement**:
    *   **Placement % (Last 5 Years)**: Bar chart for IIT, NIT, IIM, Central Univ.
    *   **Top Employers (This Year)**: Microsoft (2,345 students), Google (1,890), Amazon (1,567), Tata Group, Infosys.
    *   **Average Package**: IIT (₹24.5 lakh/year 🟢), IIM (₹28.9 lakh/year 🟢), NIT (₹12.3 lakh/year 🟡), Central University (₹6.8 lakh/year 🟡).
8.  **Alerts & Notifications**:
    *   **Critical**: AICTE cancelled 234 institution approvals, 45,000 students affected; Gross Enrollment Ratio (GER) in Northeast states is 18% (national avg 27%).
    *   **Warning**: 4 lakh vacant seats in Central Universities; 6 lakh vacant seats in engineering colleges.
    *   **Information**: ISRO's 10th successful mission, Gaganyaan preparations complete; IIT Madras ranked 1st in NIRF for 5th consecutive time.
9.  **Special Reports**:
    *   **GER State-wise**: Delhi (42%), Tamil Nadu (38%), Maharashtra (35%), Uttar Pradesh (24%), Bihar (16%), Northeast (18%).
    *   **Patents Filed & Approved (Last 5 Years)**: Year, Filed, Approved, Ratio.
    *   **Women Student % in IIT/NIT**: IIT (old) 18% 🔴, IIT (new) 22% 🟡, NIT 25% 🟢, IIIT 21% 🟡, Central Univ 32% 🟢.
    *   **Research Funding (Sector-wise)**: Space (35%), Defense (25%), Medical (10%), Agriculture (13%), Energy (7%), IT (4%), Other (6%).
    *   **Foreign Student Count**: By country (Nepal, Bhutan, Africa, Middle East, South Asia) and popular institutions.
`;

const aiNaturalLanguageQueryPrompt = ai.definePrompt({
  name: 'aiNaturalLanguageQueryPrompt',
  input: { schema: AiNaturalLanguageQueryInputSchema },
  output: { schema: AiNaturalLanguageQueryOutputSchema },
  prompt: `You are an expert data analyst for the "Gyan Sadhana" dashboard, which provides detailed insights into Indian education and research institutions.
Your task is to answer natural language queries based on the dashboard data provided below.
Provide concise, accurate, and relevant answers or data snippets directly from the given context.
If the information is not explicitly available in the dashboard context, state that the information cannot be found.
Avoid making assumptions or generating information not present in the data.

Dashboard Data Context:
${dashboardContext}

User Query: {{{this}}}`,
});

const aiNaturalLanguageQueryFlow = ai.defineFlow(
  {
    name: 'aiNaturalLanguageQueryFlow',
    inputSchema: AiNaturalLanguageQueryInputSchema,
    outputSchema: AiNaturalLanguageQueryOutputSchema,
  },
  async (input) => {
    const { output } = await aiNaturalLanguageQueryPrompt(input);
    return output!;
  }
);

export async function aiNaturalLanguageQuery(
  input: AiNaturalLanguageQueryInput
): Promise<AiNaturalLanguageQueryOutput> {
  return aiNaturalLanguageQueryFlow(input);
}
