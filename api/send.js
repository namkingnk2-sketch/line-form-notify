import axios from "axios";

export default async function handler(req, res) {
  // อนุญาตเฉพาะ POST
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).send("Missing message");
    }

    // เรียก LINE Messaging API
    await axios.post(
      "https://api.line.me/v2/bot/message/push",
      {
        to: process.env.LINE_GROUP_ID,
        messages: [
          {
            type: "text",
            text: message
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.LINE_ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error(error.response?.data || error.message);
    return res.status(500).json({ success: false });
  }
}
