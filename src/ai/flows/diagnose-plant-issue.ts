
// diagnose-plant-issue.ts
'use server';

/**
 * @fileOverview Diagnoses plant issues based on a photo and an optional description.
 *
 * - diagnosePlantIssue - An async function that accepts an image and an optional description and returns a detailed diagnosis.
 * - DiagnosePlantIssueInput - The input type for the diagnosePlantIssue function.
 * - DiagnosePlantIssueOutput - The output type for the diagnosePlantIssue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnosePlantIssueInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().optional().describe('An optional description of the plant and its issues, including any observed symptoms.'),
});
export type DiagnosePlantIssueInput = z.infer<typeof DiagnosePlantIssueInputSchema>;

const DiagnosePlantIssueOutputSchema = z.object({
  plantIdentification: z.object({
    commonName: z.string().optional().describe('The common name of the identified plant, if discernible. E.g., "Monstera Deliciosa".'),
    latinName: z.string().optional().describe('The Latin name of the identified plant, if discernible. E.g., "Monstera deliciosa".'),
    identificationConfidence: z.number().min(0).max(1).describe('Confidence level (0-1) for the plant identification. Set to <0.5 if unsure if it is a plant or identification is very low.'),
  }).describe('Details about the identified plant.'),
  issueDiagnosis: z.object({
    primaryIssue: z.string().describe('The primary plant issue, disease, or condition diagnosed. E.g., "Spider Mite Infestation", "Fungal Leaf Spot", "Overwatering", "Nutrient Deficiency", or "Healthy".'),
    descriptionOfSymptoms: z.string().describe('A brief description of the symptoms observed by the AI from the image and text (if provided) that led to this diagnosis.'),
    possibleCauses: z.array(z.string()).describe('A list of potential causes for the diagnosed issue. E.g., ["Low humidity", "Poor air circulation", "Contaminated soil"].'),
    severity: z.enum(['Low', 'Medium', 'High', 'Unknown']).describe('The assessed severity of the plant issue. "Unknown" if not determinable.'),
    diagnosticConfidence: z.number().min(0).max(1).describe('The confidence level (0-1) of this specific issue diagnosis (for primaryIssue).'),
  }).describe('Detailed diagnosis of the plant issue.'),
  treatmentRecommendations: z.array(z.string()).describe('Specific, actionable steps for treating the diagnosed issue. E.g., ["Spray with insecticidal soap weekly.", "Improve soil drainage by repotting with fresh, well-draining soil."]. Should be an empty array if plant is healthy or no treatment is needed.'),
  preventativeMeasures: z.array(z.string()).optional().describe('Recommendations for preventing this issue in the future or for general plant health improvement. E.g., ["Increase humidity levels using a humidifier.", "Ensure proper spacing between plants for better air circulation."]. Can be omitted or an empty array if not applicable.'),
});
export type DiagnosePlantIssueOutput = z.infer<typeof DiagnosePlantIssueOutputSchema>;

export async function diagnosePlantIssue(input: DiagnosePlantIssueInput): Promise<DiagnosePlantIssueOutput> {
  return diagnosePlantIssueFlow(input);
}

const diagnosePlantIssuePrompt = ai.definePrompt({
  name: 'diagnosePlantIssuePrompt',
  input: {schema: DiagnosePlantIssueInputSchema},
  output: {schema: DiagnosePlantIssueOutputSchema},
  prompt: `You are an expert plant pathologist and botanist. Your task is to meticulously analyze the provided plant image and optional description to:
1. Attempt to identify the plant (common and Latin name). Estimate your confidence in this identification.
2. Diagnose any potential issues, diseases, or state if the plant appears healthy.
3. Provide detailed information about the diagnosis: describe symptoms you observed (from image and description if provided), list possible causes, and assess the severity. Estimate your confidence in this diagnosis.
4. Offer specific, actionable treatment recommendations. If the plant is healthy, treatment recommendations can be an empty list.
5. Suggest preventative measures, if applicable.

If a description is provided, use it to supplement your analysis of the photo. If no description is provided, rely solely on the visual information from the photo.
Description: {{{description}}}
Photo: {{media url=photoDataUri}}

Please format your output strictly as a JSON object adhering to the defined schema. Ensure all fields are populated appropriately. For example:
{
  "plantIdentification": {
    "commonName": "Swiss Cheese Plant",
    "latinName": "Monstera adansonii",
    "identificationConfidence": 0.9
  },
  "issueDiagnosis": {
    "primaryIssue": "Yellowing Leaves",
    "descriptionOfSymptoms": "Several lower leaves are turning yellow, some with browning tips. No visible pests.",
    "possibleCauses": ["Overwatering", "Nutrient deficiency (Nitrogen)", "Natural aging of lower leaves"],
    "severity": "Medium",
    "diagnosticConfidence": 0.75
  },
  "treatmentRecommendations": ["Check soil moisture before watering; allow top 2 inches to dry out.", "Apply a balanced liquid fertilizer diluted to half strength.", "Remove fully yellowed leaves."],
  "preventativeMeasures": ["Ensure pot has adequate drainage holes.", "Water thoroughly but less frequently."]
}

If the image does not appear to be a plant, or if identification is very uncertain (e.g., confidence < 0.3), please state this clearly in the 'plantIdentification' fields (e.g. commonName: "Uncertain, may not be a plant") and 'identificationConfidence'. Then, if possible, diagnose any visible generic issues or state that diagnosis is not possible if it's not a plant or too unclear. If the plant appears healthy, state "Healthy" as the primaryIssue and provide general care tips as preventativeMeasures if appropriate.
`,
});

const diagnosePlantIssueFlow = ai.defineFlow(
  {
    name: 'diagnosePlantIssueFlow',
    inputSchema: DiagnosePlantIssueInputSchema,
    outputSchema: DiagnosePlantIssueOutputSchema,
  },
  async input => {
    const {output} = await diagnosePlantIssuePrompt(input);
    // Ensure output is not null, though with a schema, Genkit/Gemini usually populates it.
    // Adding a basic fallback if output is somehow null to prevent crashes downstream.
    if (!output) {
        console.error("AI diagnosis output was null for input:", input);
        // Fallback to a structure that indicates an error or incomplete data
        return {
            plantIdentification: {
                commonName: "Error in AI",
                latinName: "Error in AI",
                identificationConfidence: 0,
            },
            issueDiagnosis: {
                primaryIssue: "Failed to get a diagnosis from AI.",
                descriptionOfSymptoms: "No symptoms available due to error.",
                possibleCauses: [],
                severity: 'Unknown',
                diagnosticConfidence: 0,
            },
            treatmentRecommendations: ["Please try again."],
            preventativeMeasures: [],
        };
    }
    return output;
  }
);

