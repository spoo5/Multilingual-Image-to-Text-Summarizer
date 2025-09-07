import client from "./client";

export async function processFile(file, enhance, language) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("enhance", enhance);   // ✅ send checkbox value
  formData.append("language", language); // ✅ send target language

  const res = await client.post("/process", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
}
