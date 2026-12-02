export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const response = await fetch(
            "https://homsi24-elektro-chatbot-flask-ai.hf.space/api/chatbot",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: req.body?.message ?? "" }),
            },
        );

        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (error) {
        return res.status(500).json({
            reply: "⚠️ Gagal terhubung ke engine AI Chatbot Flask di Hugging Face.",
            intent: "error",
        });
    }
}
