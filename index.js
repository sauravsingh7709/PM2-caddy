const express = require('express');
const app = express();
const port = 3000;  

app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.get('/crash', (req, res) => {
  res.send('Server will crash now!');
  process.exit(1); // Exit the process with a non-zero code to indicate an error
});
//taking input from params
app.get('/:id', (req, res) => {
  const id = req.params.id;
  res.send(`You entered: ${id}`);
});

app.listen(port, () => {
  console.log(`Server is running on Port:${port}`);
});