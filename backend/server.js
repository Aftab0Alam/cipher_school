const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json({limit: '5mb'}));

const DB_FOLDER = path.join(__dirname, "projects");
if (!fs.existsSync(DB_FOLDER)) fs.mkdirSync(DB_FOLDER);

app.post("/api/save", (req, res) => {
  const { projectId, files } = req.body;
  if (!projectId) return res.status(400).json({ error: "projectId required" });
  const out = { projectId, files, savedAt: new Date().toISOString() };
  fs.writeFileSync(path.join(DB_FOLDER, projectId + ".json"), JSON.stringify(out, null, 2));
  res.json({ ok: true });
});

app.get("/api/load/:projectId", (req, res) => {
  const id = req.params.projectId;
  const file = path.join(DB_FOLDER, id + ".json");
  if (!fs.existsSync(file)) return res.status(404).json({ error: "not found" });
  const content = JSON.parse(fs.readFileSync(file));
  res.json(content);
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log("CipherStudio backend listening on", port));