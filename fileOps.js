const fsPromises = require('fs').promises
const fs = require('fs')
const path = require('path')

const fileOps = async () => {
    try {
        const data = await fsPromises.readFile(path.join(__dirname, 'logs', 'log.txt'), 'utf8')
        console.log(data)
        // await fsPromises.unlink(path.join(__dirname, 'docFolder', 'rejoinder.txt'))
        // await fsPromises.rmdir('./docFoler')
        if (!fs.existsSync('./docFolder')) {
            await fsPromises.mkdir('./docFolder')
            console.log('docFoler created')
        }
        // console.log(data)
        await fsPromises.writeFile(path.join(__dirname, 'docFolder', 'reply.txt'), 'Na my area be this o!')
        await fsPromises.appendFile(path.join(__dirname, 'docFolder', 'reply.txt'), '\n\n fire me I fire you!')
        await fsPromises.rename(path.join(__dirname, 'docFolder', 'reply.txt'), path.join(__dirname, 'docFolder', 'rejoin.txt'))
        const newData = fsPromises.readFile(path.join(__dirname, 'docFolder', 'reaction.txt'))
        console.log(newData)

    } catch (error) {
        console.error(error)
    }
}

// fileOps()
module.exports = fileOps