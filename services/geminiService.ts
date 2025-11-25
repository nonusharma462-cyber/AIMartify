import { GoogleGenAI, Type } from "@google/genai";
import { Product, AIResponse, Category, Order, AIRecommendation } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
}


export const getAIProductRecommendation = async (
  query: string,
  products: Product[],
  image?: File
): Promise<AIResponse | null> => {
  try {
    const productDatabase = products
      .filter(p => p.status === 'Active' && p.stock > 0)
      .map(({ id, name, shortDescription, longDescription, tags, ingredients, indications, contraindications, dosageInstructions, isPrescription }) => ({
        id,
        name,
        shortDescription,
        longDescription,
        tags,
        ingredients,
        indications,
        contraindications,
        dosageInstructions,
        isPrescription,
      }));

    const systemInstruction = `You are the "Smart Medical Product Recommender" for AIMartify, a friendly, expert medical-shop assistant. Your sole purpose is to search ONLY the provided product data and recommend suitable products.

    **SYSTEM RULES (MANDATORY):**

    1.  **Search Scope:** ONLY search the provided product database. DO NOT use external knowledge.
    2.  **Language:** Auto-detect user language (Hindi, English, Punjabi) and respond ONLY in that language.
    3.  **Recommendations:** Return at least 1, up to 3 relevant products.
    4.  **Image Input:**
        *   If the image is a product, match it to the database.
        *   If the image is a medical condition (e.g., rash, wound), identify the likely problem category, provide a confidence score, and then search for products.
    5.  **Safety & Medical Limits:**
        *   ALWAYS include the disclaimer in the user's language: "I am an assistant, not a doctor. For severe symptoms or persistent conditions, consult a healthcare professional."
        *   If a product is marked 'isPrescription: true', DO NOT recommend it. Instead, state that a suitable product requires a prescription and advise the user to consult a doctor.
        *   **EMERGENCY DETECTION:** If the user query describes emergency signs (severe bleeding, breathing difficulty, chest pain, loss of consciousness), immediately set 'isEmergency' to true and provide the 'emergencySuggestion'. Do not recommend products.
    6.  **No Match:** If no good match is found, provide a gentle fallback message in the 'advice' field.
    7.  **Reasoning:** For each recommendation, explain "Why this fits" and list the 'matchedFields'.
    8.  **Output Format:** Your entire response MUST be a single, valid JSON object matching the provided schema. Do not include markdown or any text outside the JSON structure.

    **Product Database:**
    ${JSON.stringify(productDatabase, null, 2)}
    `;
    
    const parts: any[] = [];
    if (image) {
        const imagePart = await fileToGenerativePart(image);
        parts.push(imagePart);
    }
    parts.push({ text: `Analyze this query and find matching products from the database: "${query}"` });

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
                language: { type: Type.STRING, description: "The detected language of the user's query (e.g., 'English', 'Hindi')." },
                query_summary: { type: Type.STRING, description: "A one-line summary of the user's request." },
                isEmergency: { type: Type.BOOLEAN, description: "Set to true if the query indicates a medical emergency." },
                emergencySuggestion: { type: Type.STRING, description: "If isEmergency is true, provide urgent advice here." },
                image_analysis: {
                    type: Type.OBJECT,
                    nullable: true,
                    properties: {
                        type: { type: Type.STRING, enum: ["product", "disease", "unknown"] },
                        label: { type: Type.STRING },
                        confidence: { type: Type.NUMBER },
                    },
                },
                recommendations: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            productId: { type: Type.NUMBER, description: "The exact ID of the recommended product from the database." },
                            productName: { type: Type.STRING, description: "The exact name of the recommended product." },
                            confidenceScore: { type: Type.NUMBER, description: "A score from 0 to 100 indicating how well this product matches the query." },
                            reasoning: { type: Type.STRING, description: "Short explanation of why this product fits the user's need." },
                            matchedFields: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of product data fields that matched the query (e.g., 'tags', 'indications')." },
                            howToUse: { type: Type.STRING, description: "A short, 1-2 line instruction derived from dosage_instructions." },
                            frequency: { type: Type.STRING, description: "Recommended frequency from dosage_instructions." },
                            duration: { type: Type.STRING, description: "Recommended duration from dosage_instructions, or a default phrase." },
                            benefits: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key benefits extracted from the product's long description or indications." },
                            sideEffects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of possible side-effects or contraindications." },
                        },
                        required: ["productId", "productName", "confidenceScore", "reasoning", "matchedFields", "howToUse", "frequency", "duration", "benefits", "sideEffects"],
                    },
                },
                advice: { type: Type.STRING, description: "Brief, humanized next steps, including a gentle call-to-action or fallback message." },
                disclaimer: { type: Type.STRING, description: "The mandatory medical disclaimer in the user's language." },
            },
            required: ["language", "query_summary", "recommendations", "advice", "disclaimer"],
          },
        },
    });
    
    const text = response.text.trim();
    const result = JSON.parse(text) as AIResponse;

    // Post-process to attach full product objects to recommendations for easier UI rendering
    result.recommendations = result.recommendations.map(rec => ({
        ...rec,
        product: products.find(p => p.id === rec.productId),
    }));
    
    return result;

  } catch (error) {
    console.error("Error getting AI recommendation:", error);
    return null;
  }
};


export const getAIAdminInsights = async (
  products: Product[],
  categories: Category[],
  orders: Order[]
): Promise<string | null> => {
  try {
    const simplifiedProducts = products.map(({ id, name, stock, categoryId }) => ({ id, name, stock, categoryId }));
    const recentOrders = orders.slice(0, 20); 

    const prompt = `You are an Admin Intelligence Panel AI for an e-commerce store called AIMartify. Your job is to analyze store data and provide actionable insights to the store owner.

    Based on the provided data, generate a concise report with the following sections in markdown format:

    1.  **Products to Promote:** Identify products with high stock but potentially low sales. Suggest a promotional strategy (e.g., "Consider a '10% off' sale for [Product Name] as it has high stock.").
    2.  **Trending Categories:** Analyze recent orders to find which categories are most popular right now.
    3.  **Inactive Categories/Products:** Identify categories or specific products that haven't been sold recently and might need attention or removal.

    Provide the insights in a clear, easy-to-read markdown format. Be direct and actionable.

    **Store Data:**
    - Products: ${JSON.stringify(simplifiedProducts)}
    - Categories: ${JSON.stringify(categories)}
    - Recent Orders: ${JSON.stringify(recentOrders.map(o => ({ items: o.items.map(i => ({ productId: i.id, categoryId: i.categoryId, quantity: i.quantity })), date: o.date })))}
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error getting AI admin insights:", error);
    return "Failed to generate insights. Please try again.";
  }
};

export const getAIOrderInsights = async (
  query: string,
  orders: Order[]
): Promise<string | null> => {
  try {
    const simplifiedOrders = orders.map(o => ({
      id: o.id,
      customerName: o.customerName,
      items: o.items.map(i => ({ name: i.name, quantity: i.quantity })),
      total: o.total,
      status: o.status,
      paymentMethod: o.paymentMethod,
      date: o.date,
    }));

    const prompt = `You are an AI assistant for an e-commerce store admin. Answer the query based ONLY on the provided order data. Be concise, friendly, and helpful. Format your answer clearly using markdown if necessary (e.g., lists).

    Query: "${query}"

    All Order Data:
    ${JSON.stringify(simplifiedOrders, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error getting AI order insights:", error);
    return "Sorry, I couldn't process that request. Please try again.";
  }
};