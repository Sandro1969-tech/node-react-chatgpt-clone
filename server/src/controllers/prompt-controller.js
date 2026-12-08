const InputPrompt = require("../models/input-prompt")
const gemini = require("../config/gemini")

module.exports = {
	async sendText(req, res) {
		const inputModel = new InputPrompt(req.body)

		try {
			const text = await gemini.generateText(inputModel)

			return res.status(200).json({
				sucess: true,
				data: text,
			})
		} catch (error) {
			console.error(error)

			return res.status(400).json({
				sucess: false,
				error: error.message || "There was an inssue on the server",
			})
		}
	},
}
