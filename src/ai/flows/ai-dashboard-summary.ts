'use server';
/**
 * @fileOverview This file implements the Genkit flow for the 'Gyan Sadhana' dashboard summary.
 * It provides an AI-generated summary of the dashboard's current state, highlighting
 * key trends and anomalies in institutional performance, student enrollment, and research output.
 *
 * - aiDashboardSummary - A function that generates the AI summary.
 * - AiDashboardSummaryInput - The input type for the aiDashboardSummary function.
 * - AiDashboardSummaryOutput - The return type for the aiDashboardSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema Definition
const AiDashboardSummaryInputSchema = z.object({
  date: z.string().describe('The current date for the summary, e.g., "15 मार्च 2026".'),
  mainMetrics: z.object({
    totalInstitutions: z.number().describe('Total number of universities and institutions.'),
    newInstitutions: z.number().describe('Number of new institutions added this year.'),
    totalStudentsCrores: z.number().describe('Total number of students in higher education (in crores).'),
    studentGrowthYoY: z.number().describe('Student growth percentage year-over-year.'),
    totalResearchProjects: z.number().describe('Total number of research projects.'),
    newResearchProjects: z.number().describe('Number of new research projects this year.'),
    totalPublications: z.number().describe('Total number of research papers published.'),
    publicationGrowthLastYear: z.number().describe('Publication growth percentage compared to last year.'),
  }).describe('Key aggregate metrics for the entire dashboard.'),
  stateWiseHighEducation: z.array(z.object({
    state: z.string().describe('Name of the Indian state.'),
    universities: z.number().describe('Number of universities in the state.'),
    studentsLakhs: z.number().describe('Number of students in the state (in lakhs).'),
    status: z.enum(['🟢', '🟡', '🔴']).describe('Status indicator for the state based on performance/enrollment (Green: Good, Yellow: Average, Red: Concern).'),
  })).describe('Geographical overview of higher education institutions and student numbers by state.'),
  topInstitutionsPerformance: z.array(z.object({
    name: z.string().describe('Name of the institution.'),
    nirfRank: z.number().nullable().describe('NIRF rank of the institution, null if not ranked.'),
    placementPercent: z.number().nullable().describe('Placement percentage, null if not available.'),
    students: z.number().describe('Number of students.'),
    status: z.enum(['🟢', '🟡', '🔴']).describe('Overall status of the institution.'),
  })).describe('Performance details of top-tier institutions.'),
  researchOrganizationMonitoring: z.array(z.object({
    organization: z.string().describe('Name of the research organization (e.g., ISRO, ICMR).'),
    totalProjects: z.number().describe('Total research projects.'),
    patentsFiled: z.number().describe('Number of patents filed.'),
    publications: z.number().describe('Number of research papers published.'),
    fundingCrores: z.number().describe('Funding received in crores.'),
    status: z.enum(['🟢', '🟡', '🔴']).describe('Overall status of the research organization.'),
  })).describe('Monitoring of key research and development organizations.'),
  regulatoryOversight: z.object({
    ugcRecognizedUniversities: z.number().describe('Number of UGC recognized universities.'),
    aicteRecognizedInstitutes: z.number().describe('Number of AICTE recognized institutes.'),
    ugcApprovalCancelledThisYear: z.number().describe('Number of UGC approvals cancelled this year.'),
    aicteApprovalCancelledThisYear: z.number().describe('Number of AICTE approvals cancelled this year.'),
    engineeringVacantSeatsLakhs: z.number().describe('Vacant seats in engineering colleges (in lakhs).'),
    centralUnivVacantSeatsLakhs: z.number().describe('Vacant seats in central universities (in lakhs).'),
  }).describe('Regulatory compliance and oversight data from UGC and AICTE.'),
  isroMissionUpdates: z.object({
    gaganyaan: z.string().describe('Status/update for Gaganyaan mission.'),
    chandrayaan4: z.string().describe('Status/update for Chandrayaan-4 mission.'),
    adityaL1: z.string().describe('Status/update for Aditya L-1 mission.'),
    shukraMission: z.string().describe('Status/update for Shukra Mission.'),
    launchesPlanned: z.number().describe('Planned satellite launches this year.'),
    launchesSuccessful: z.number().describe('Successful satellite launches this year.'),
    launchesFailed: z.number().describe('Failed satellite launches this year.'),
  }).describe('Current status and statistics of ISRO space missions.'),
  placementOverview: z.object({
    topEmployers: z.array(z.object({
      company: z.string().describe('Name of the top employer.'),
      studentsPlaced: z.number().describe('Number of students placed by this employer.'),
      rank: z.number().describe('Rank of the employer.'),
    })).describe('List of top employers this year.'),
    averagePackageIIT: z.number().describe('Average annual package for IITs (in lakhs/year).'),
    averagePackageIIM: z.number().describe('Average annual package for IIMs (in lakhs/year).'),
    averagePackageNIT: z.number().describe('Average annual package for NITs (in lakhs/year).'),
    averagePackageCentralUniv: z.number().describe('Average annual package for Central Universities (in lakhs/year).'),
  }).describe('Overview of student placements and average packages.'),
  criticalAlerts: z.array(z.string()).describe('List of critical and warning alerts.'),
  gerReport: z.array(z.object({
    state: z.string().describe('Name of the state.'),
    gerPercent: z.number().describe('Gross Enrollment Ratio percentage.'),
    nationalAverageStatus: z.enum(['🟢', '🟡', '🔴']).describe('Status compared to national average (Green: Above, Yellow: Near, Red: Below).'),
  })).describe('State-wise Gross Enrollment Ratio (GER) report.'),
  womenEnrollmentIITNIT: z.array(z.object({
    group: z.string().describe('Institution group (e.g., IIT (पुराने), NIT).'),
    womenPercent: z.number().describe('Percentage of women students.'),
    targetStatus: z.enum(['🟢', '🟡', '🔴']).describe('Status against target (Green: Met, Yellow: Near, Red: Below).'),
  })).describe('Report on women enrollment percentage in IITs/NITs and other central universities.'),
  researchFundingBySector: z.array(z.object({
    sector: z.string().describe('Research sector (e.g., अंतरिक्ष, रक्षा).'),
    fundingCrores: z.number().describe('Funding received in crores.'),
    percentage: z.number().describe('Percentage of total funding.'),
  })).describe('Report on research funding distribution by sector.'),
});
export type AiDashboardSummaryInput = z.infer<typeof AiDashboardSummaryInputSchema>;

// Output Schema Definition
const AiDashboardSummaryOutputSchema = z.string().describe('A comprehensive and concise summary of the dashboard highlighting key trends, performance, and anomalies for an administrator.');
export type AiDashboardSummaryOutput = z.infer<typeof AiDashboardSummaryOutputSchema>;

// Wrapper function to call the Genkit flow
export async function aiDashboardSummary(input: AiDashboardSummaryInput): Promise<AiDashboardSummaryOutput> {
  return aiDashboardSummaryFlow(input);
}

// Genkit Prompt Definition
const aiDashboardSummaryPrompt = ai.definePrompt({
  name: 'aiDashboardSummaryPrompt',
  input: {schema: AiDashboardSummaryInputSchema},
  output: {schema: AiDashboardSummaryOutputSchema},
  prompt: `You are an intelligent assistant providing a summary for the 'Gyan Sadhana' educational dashboard for an administrator.
The goal is to quickly grasp the overall educational landscape of India, highlighting key trends, significant achievements, and critical areas of concern (anomalies).
Provide a concise, narrative summary, structured into the following sections. Do not use bullet points unless necessary for a list of alerts.

Current Date: {{{date}}}

**1. Overall Educational Landscape & Key Metrics:**
Analyze the 'mainMetrics' to describe the current scale of the education system, noting growth or decline in institutions, students, research projects, and publications. Highlight any significant percentage changes.

**2. Institutional Performance & State-wise Trends:**
Review 'topInstitutionsPerformance' and 'stateWiseHighEducation'. Comment on the performance of top institutions (e.g., NIRF ranks, placements). Identify any states with notable high or low university/student counts or specific status indicators (🟢, 🟡, 🔴) from 'stateWiseHighEducation' and 'gerReport'. Mention states with GER significantly below the national average.

**3. Research & Development (R&D) Overview:**
Summarize 'researchOrganizationMonitoring' and 'researchFundingBySector'. Highlight the activities and funding of major research bodies like ISRO, ICMR, etc. Point out any organizations with concerning statuses. Describe the distribution of research funding across sectors, noting dominant areas.

**4. Regulatory Compliance & Challenges:**
Based on 'regulatoryOversight', comment on the number of recognized institutions and any cancellations by UGC/AICTE. Address the issue of vacant seats in engineering colleges and central universities.

**5. ISRO Mission Updates:**
Summarize the current status of key ISRO missions from 'isroMissionUpdates', noting successes, progress, and any planned/failed launches.

**6. Student Admissions & Placements:**
Review 'placementOverview' and 'womenEnrollmentIITNIT'. Discuss overall placement trends, highlight top employers, and average packages for different institution types. Analyze the women enrollment percentages in IITs/NITs against targets, noting any areas needing improvement (🔴).

**7. Critical Alerts & Urgent Matters:**
List all 'criticalAlerts' clearly, emphasizing their potential impact.

Ensure the summary is clear, professional, and directly addresses the administrator's need for quick, actionable insights. Prioritize critical information and significant trends.
`
});

// Genkit Flow Definition
const aiDashboardSummaryFlow = ai.defineFlow(
  {
    name: 'aiDashboardSummaryFlow',
    inputSchema: AiDashboardSummaryInputSchema,
    outputSchema: AiDashboardSummaryOutputSchema,
  },
  async (input) => {
    const {output} = await aiDashboardSummaryPrompt(input);
    if (!output) {
      throw new Error('Failed to generate dashboard summary.');
    }
    return output;
  }
);
