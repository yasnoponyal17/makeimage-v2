const express = require('express')
const sharp = require('sharp')

const app = express()

app.get('/login', function (req, res) {
    res.send('1155290')
})

app.get('/makeimage', async function (req, res) {
    const buffer = await sharp({
        create: {
            width: Number(req.query.width),
            height: Number(req.query.height),
            channels: 4,
            background: { r: 255, g: 0, b: 0, alpha: 0.5 }
        }
    })
        .png()
        .toBuffer();


    res.setHeader('Content-Type', 'image/png')
    res.send(buffer)
})

app.listen(process.env.PORT || 3000, () => {
    console.log('Сервер запущен: http://localhost:3000')
})