const destinationService = require("./destination.service")

class destinationController {
    async createController(req, res){
        try {
            const destination = await destinationService.create(req.body)
            return res.status(201).json({
                success: true,
                message: "destination yaratildi",
                destination
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: error.message || "Serverda xatolik" })
        }
    }

    async getAllController(req, res){
        try {
            const destination = await destinationService.getAll()
            return res.status(200).json({ success: true, destination })
        } catch (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Serverda xatolik" })
        }
    }

    async getOneController(req,res){
        try {
            const destination = await destinationService.getOne(req.params.id)
            return res.status(200).json({ success: true, destination })
        } catch (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Serverda xatolik" })
        }
    }

    async updateController(req, res) {
        try {
            const destination = await destinationService.update(req.params.id, req.body)
            return res.status(200).json({ success: true, destination })
        } catch (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Serverda xatolik" })
        }
    }

    async deleteController(req, res){
        try {
            const destination = await destinationService.delete(req.params.id)
            return res.status(200).json({ success: true, message: "destination o'chirildi" })
        } catch (error) {
            console.log(error);
            return res.status(500).json({ success: false, message: "Serverda xatolik" })
        }
    }
}

module.exports = new destinationController()