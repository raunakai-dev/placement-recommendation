import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    throw new Error("NVIDIA_API_KEY is not set in environment variables");
  }
  const res = await fetch("https://integrate.api.nvidia.com/v1/models", {
    headers: { "Authorization": `Bearer ${apiKey}` }
  });
  const data = await res.json();
  const llamaModels = data.data.map((m: any) => m.id).filter((id: string) => id.toLowerCase().includes('llama'));
  console.log(llamaModels);
}

main();
