const { prisma } = require("../../db/db");

class destinationRepo {
  async create(data) {
    return await prisma.destination.create({ data });
  }
  async findMany(){
    return await prisma.destination.findMany()
  }
  async findOne(id){
    return await prisma.destination.findUnique({where: {id}})
  }
  async update(id, data){
    return await prisma.destination.update({where: {id}, data})
  }
  async delete(id){
    return await prisma.destination.delete({where: {id}})
  }
}
module.exports = new destinationRepo()
