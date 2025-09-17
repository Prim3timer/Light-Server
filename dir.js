const fs = require('fs')

// if directory: new does not exist
if (!fs.existsSync('./new')){
fs.mkdir('./new', (err)=> {
    if (err) throw err
    console.log('directory created')
})
}


// make directory called 'new'


// if directory: new does exist
if (fs.existsSync('./new')){
    fs.rmdir('./new', (err)=> {
    if (err) throw err
    console.log('directory removed')
})
}


