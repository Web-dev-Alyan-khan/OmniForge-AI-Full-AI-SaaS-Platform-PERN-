import sql from "../configs/db.js";

export const getUserCreation = async (req, res) => {
  try {
    const userId = "anonymous";

    const creations = await sql`
      SELECT * FROM creations
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `;

    res.status(200).json({ success: true, creations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPublishCreations = async (req, res) => {
  try {
    const creations = await sql`
      SELECT * FROM creations
      WHERE publish = true
      ORDER BY created_at DESC
    `;

    res.status(200).json({ success: true, creations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleLikeCreations = async (req, res) => {
  try {

    const userId = "anonymous"
    const { id } = req.body

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Creation id is required"
      })
    }

    const result = await sql`
      SELECT * FROM creations WHERE id = ${id}
    `

    if (!result.length) {
      return res.status(404).json({
        success: false,
        message: "Creation not found"
      })
    }

    const creation = result[0]

    let likes = creation.likes || []

    const isLiked = likes.includes(userId)

    likes = isLiked
      ? likes.filter(u => u !== userId)
      : [...likes, userId]

    await sql`
      UPDATE creations
      SET likes = ${sql.array(likes, "text")}
      WHERE id = ${id}
    `

    return res.json({
      success: true,
      likes
    })

  } catch (error) {

    console.log("LIKE ERROR:", error)

    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}