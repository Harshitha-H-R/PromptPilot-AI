import axios from "axios";

const api = axios.create({
    baseURL: "https://promptpilot-ai-kux6.onrender.com",
});

export const generatePrompt = async (
  userInput,
  optimizationLevel = "advanced",
  category = "general"
) => {
  const response = await api.post("/generate", {
    user_input: userInput,
    optimization_level: optimizationLevel,
    category,
  });

  return response.data;
};
