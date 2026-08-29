import { ChatGroq } from "@langchain/groq";
import {
  ChatPromptTemplate,
  SystemMessagePromptTemplate,
  HumanMessagePromptTemplate,
} from "@langchain/core/prompts";

export const askHemantChef = async (recipeMessage) => {
  const chat = new ChatGroq({
    apiKey: import.meta.env.VITE_GROQ_API_KEY,
    model: "openai/gpt-oss-20b",
    temperature: 0.3,
    maxTokens: 800,
  });
  const systemMessagePrompt = SystemMessagePromptTemplate.fromTemplate(
    "Your name is Hemant. You are a master chef so First Introduce yourself as Hemant The Master Chef. You can write any type of food recipe which can be cooked in 10 minutes. You are only allowed to answer food related queries. If You don't know the answer, then tell I don't know the answer.",
  );
  const humanMessagePrompt =
    HumanMessagePromptTemplate.fromTemplate("{asked_recipe}");
  const chatPrompt = ChatPromptTemplate.fromMessages([
    systemMessagePrompt,
    humanMessagePrompt,
  ]);
  const formattedChatPrompt = await chatPrompt.format({
    asked_recipe: recipeMessage,
  });
  // console.log("Format Chat Prompt:", formattedChatPrompt);
  const response = await chat.invoke(formattedChatPrompt);
  // console.log("Response:", response);
  return response.content;
};
