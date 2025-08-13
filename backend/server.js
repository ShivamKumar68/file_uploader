const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Enable CORS
app.use(cors());

// Serve frontend files statically
app.use(express.static(path.join(__dirname, '../frontend')));

// Multer setup for file uploads
const upload = multer({
  dest: path.join(__dirname, 'uploads/')
});

// Route: Upload file
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const uploadedFilePath = req.file.path;

  // Read file content
  fs.readFile(uploadedFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Failed to read uploaded file.');
    }

    // Save content to result.txt
    fs.writeFile(path.join(__dirname, 'result.txt'), data, (err) => {
      if (err) {
        return res.status(500).send('Failed to write to result.txt');
      }

      res.send('✅ File uploaded and content saved to result.txt');
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
