
import openRouterService from './openrouterService';

export const analyzeProjectDescription = async (description: string): Promise<string> => {
    try {
        const prompt = `
            You are a world-class real estate analyst specializing in the Dubai market.
            Analyze the following project description and provide a concise, insightful analysis for a potential investor.
            Format your response in clear sections using markdown.

            The analysis should include:
            1.  **Executive Summary:** A brief, powerful summary of the project's key selling points.
            2.  **Investment Potential:** Comment on the potential for appreciation and rental yield based on the description. Mention key factors like location, developer reputation, and amenities.
            3.  **Target Audience:** Who is the ideal buyer or tenant for this property (e.g., families, young professionals, luxury seekers)?
            4.  **Key Questions to Ask:** What are 2-3 critical questions an investor should ask the sales agent before purchasing?

            **Project Description:**
            ---
            ${description}
            ---
        `;

        return await openRouterService.generateContent(prompt);
    } catch (error) {
        console.error("Error analyzing project with OpenRouter:", error);
        throw new Error("Failed to get analysis from AI service.");
    }
};

export const generateProjectContent = async (projectData: any): Promise<string> => {
    try {
        const prompt = `
            You are a professional real estate content writer. Create engaging content for the following project.
            Focus on highlighting key features, location benefits, and investment potential.

            **Project Details:**
            ---
            ${JSON.stringify(projectData, null, 2)}
            ---
        `;

        return await openRouterService.generateContent(prompt);
    } catch (error) {
        console.error("Error generating project content:", error);
        throw new Error("Failed to generate content from AI service.");
    }
};
