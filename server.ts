import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const PORT = 3000;

async function startServer() {
  const app = express();

  // Handle large base64 image streams
  app.use(express.json({ limit: "15mb" }));

  // API Route for GenAI Audit with Multi-Model Fallback & Client Key Overrides
  app.post("/api/audit", async (req, res) => {
    try {
      const { imageBase64, mimeType, apiKey } = req.body;
      
      if (!imageBase64 || !mimeType) {
        return res.status(400).json({ error: "Missing image data" });
      }

      // 1. CHOOSE API KEY: Prioritize client-provided key over the server environment variable
      const aiToken = apiKey?.trim() || process.env.GEMINI_API_KEY;
      if (!aiToken) {
        return res.status(400).json({ 
          error: "API Key missing. Please provide a valid Gemini API Key in the sidebar input field." 
        });
      }

      const ai = new GoogleGenAI({ apiKey: aiToken });

      const prompt = `You are a Senior Municipal Infrastructure Inspector. Inspect the uploaded community image asset. 
      Analyze the image carefully for geographical context markers (signboards, language, vehicle registration plates, structural style, soil, or landmarks). 
      If no obvious marker exists, look at clues or file name references to infer the city. For example, if it points to Jaipur, position it in Jaipur.

      Return a raw, clean JSON text response string with no backticks containing these precise keys:
      - 'category': Primary civic department (e.g., Road Damage, Waste Management).
      - 'subcategory': Naming classification (e.g., Deep Pothole).
      - 'dimensions_estimated': Visual dimensional sizing footprint.
      - 'neglect_days': Calculated integer of unaddressed days based on weathering clues.
      - 'estimated_repair_cost_inr': Numeric estimate (e.g., 4500).
      - 'risk_assessment': Strictly rated as 'High Risk', 'Medium Risk', or 'Low Risk'.
      - 'risk_justification': One-sentence engineering explanation for the risk category assigned.
      - 'estimated_city': Name of the detected city (e.g., 'Jaipur' or 'New Delhi').
      - 'estimated_latitude': Float representing the approximate latitude center of the detected area (e.g., 26.9124). Add a small random noise offset (+/- 0.01).
      - 'estimated_longitude': Float representing the approximate longitude center of the detected area (e.g., 75.7873). Add a small random noise offset (+/- 0.01).`;

      // Stable production models chain matching the new Google GenAI SDK specs
      const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash"];
      let response = null;
      let lastError = null;

      for (const modelName of modelsToTry) {
        try {
          console.log(`[ENGINE] Processing request via target: ${modelName}`);
          
          response = await ai.models.generateContent({
            model: modelName, 
            contents: [
              {
                role: "user",
                parts: [
                  {
                    inlineData: {
                      data: imageBase64,
                      mimeType: mimeType,
                    },
                  },
                  { text: prompt },
                ],
              },
            ],
            config: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          });

          if (response && response.text) {
            console.log(`[SUCCESS] Generation fulfilled by: ${modelName}`);
            break;
          }
        } catch (modelError) {
          console.warn(`[WARNING] Model ${modelName} hit a snag or rate-limit. Trying next option...`);
          lastError = modelError;
        }
      }

      if (!response || !response.text) {
        // Provide an actionable error message for the frontend log terminal
        const isQuota = lastError?.message?.includes("429") || lastError?.message?.includes("quota");
        const customMessage = isQuota 
          ? "The server key has run out of resources. Please generate your own free key at Google AI Studio and paste it into the 'AI Studio Key Gate' field."
          : lastError?.message;
          
        throw new Error(customMessage);
      }

      const responseText = response.text; 
      let auditResult;
      
      try {
        auditResult = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Failed to parse structural JSON response:", responseText, parseError);
        return res.status(500).json({ error: "Invalid JSON structure returned by AI." });
      }

      res.json(auditResult);
    } catch (error) {
      console.error("Audit processing error:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);