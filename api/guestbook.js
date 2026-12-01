const { MongoClient } = require("mongodb");

let clientPromise;

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Guestbook storage is unavailable: MONGODB_URI is not configured.");
    return res.status(503).json({ error: "Guestbook storage is not configured." });
  }

  const { name, relationship, message, language } = req.body || {};
  if (
    typeof name !== "string" ||
    typeof relationship !== "string" ||
    typeof message !== "string" ||
    typeof language !== "string"
  ) {
    return res.status(400).json({ error: "Please provide valid guestbook fields." });
  }

  const cleanName = name.trim();
  const cleanRelationship = relationship.trim();
  const cleanMessage = message.trim();
  if (
    !cleanName ||
    cleanName.length > 80 ||
    !cleanRelationship ||
    cleanRelationship.length > 80 ||
    !cleanMessage ||
    cleanMessage.length > 2000 ||
    !["ko", "vi", "ru", "mn"].includes(language)
  ) {
    return res.status(400).json({ error: "Please provide valid guestbook fields." });
  }

  try {
    if (!clientPromise) {
      clientPromise = new MongoClient(uri).connect();
    }

    const client = await clientPromise;
    await client.db("friends_journal").collection("guestbook").insertOne({
      name: cleanName,
      relationship: cleanRelationship,
      message: cleanMessage,
      language,
      createdAt: new Date()
    });

    return res.status(201).json({ saved: true });
  } catch (error) {
    console.error("Failed to save guestbook entry:", error?.name || "UnknownError");
    return res.status(500).json({ error: "Unable to save your message. Please try again later." });
  }
};
