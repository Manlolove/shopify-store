const express = require('express')
const path = require('path')

const app = express()
const port = process.env.PORT || 3000

// Serve static files from the repo root so theme-files/ and demos/ are accessible
app.use(express.static(path.join(__dirname)))

// Optional: redirect /preview to the demos preview page
app.get('/', (req, res) => {
  res.redirect('/demos/preview.html')
})

app.get('/preview', (req, res) => {
  res.sendFile(path.join(__dirname, 'demos', 'preview.html'))
})

app.listen(port, () => {
  console.log(`Static preview server running: http://localhost:${port}/preview`)
})
