import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8002",
  timeout: 120000,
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