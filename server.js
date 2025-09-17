const os = require('os')
const fs = require('fs')
const fsPromises = require('fs').promises
const path = require('path')
const express = require('express')
const app = express()
const {v4: uuid} = require('uuid')
const {format} = require('date-fns')
const logEvents = require('./logEvents')
const EventEmitter = require('events')
const fileOps = require('./fileOps')

const http = require('http')
const { fi } = require('date-fns/locale')


class Emitter extends EventEmitter {}

const myEmitter = new Emitter()


// myEmitter.on('log', (msg, fileName)=> logEvents(msg, fileName))
// setTimeout(()=> {
//     myEmitter.emit('log', 'event emitted!')

// }, 2000)


// console.log(os.version())
// console.log(os.homedir())
    //   fileOps() 

myEmitter.on('log', (msg, fileName) => logEvents(msg, fileName));
const PORT = process.env.PORT || 4500

const serveFile = async (filePath, contentType, response) => {
    try {
        const rawData = await fsPromises.readFile(
            filePath,
            !contentType.includes('image') ? 'utf8' : ''
        );
        const data = contentType === 'application/json'
            ? JSON.parse(rawData) : rawData;
        response.writeHead(
            filePath.includes('404.html') ? 404 : 200,
            { 'Content-Type': contentType }
        );
        response.end(
            contentType === 'application/json' ? JSON.stringify(data) : data
        );
    } catch (err) {
        console.log(err);
        myEmitter.emit('log', `${err.name}\t${err.message}`, 'errLog.txt');
        response.statusCode = 500;
        response.end();
    }
}

const server = http.createServer( async (req, res)=> {
    console.log(req.url, req.method)
    myEmitter.emit('log', `${req.url}\t${req.method}`, 'log.txt')
    const extension = path.extname(req.url)
    let contentType;
    
    switch (extension){
        case '.css':
            contentType = 'text/html';
            break;
            case '.js':
                contentType = 'text/javascript';
                break;
                case '.json':
                    contentType = 'application/json';
                    break;
                    case '.png':
                        contentType = 'image/png';
                        break;
                        case '.jpg':
                            contentType = 'image/jpeg'
                            break;
                            case '.txt':
                                contentType = 'text/plain';
                                break;
                                default:
                                    contentType = 'text/html';
                                }
                                let filePath =
                                contentType === 'text/html' && req.url === '/'
                                ? path.join(__dirname, 'views', 'index.html') 
                                : contentType === 'text/html' && req.url.slice(-1) === '/'
                                ? path.join(__dirname, 'views', req.url, 'index.html')
                                : contentType === 'text/html'
                                ? path.join(__dirname, 'views', req.url)
                                : path.join(__dirname, req.url)
                                
                                // making sure nothing goes wrong even if the .html extension is not provided.
                                if (!extension && req.url.slice(-1) !== '/') filePath += '.html'
                                
                                const fileExits = fs.existsSync(filePath)
                                if (fileExits){
                                    serveFile(filePath, contentType, res)
                                } else {
                                   switch(path.parse(filePath).base){
                                    case 'old-page.html':
                                    res.writeHead(301, { 'Location': '/new-page.html'})
                                    res.end()
                                    break

                                    case 'www.page.html':
                                        res.writeHead(301, { 'Location': '/'})
                                        res.end()
                                        break
                                    default:
                                        serveFile(path.join(__dirname, 'views', '404.html'), 'text/html', res)
                                }
                                }
                            })

                        
                            
                            server.listen(PORT, ()=> console.log(`Server listening on port ${PORT}`))
                            
                            
                      