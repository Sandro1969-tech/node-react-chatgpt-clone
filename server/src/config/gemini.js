const { GoogleGenAI } = require("@google/genai")
require("dotenv").config()

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

module.exports = {
	async generateText({ prompt }) {
		const response = await ai.models.generateContent({
			model: "gemini-2.5-flash",
			contents: `${prompt}`,
		})

		return response.text
	},
}
