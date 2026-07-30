// 1. Import the necessary modules and libraries
import { Router } from "express";
import { authMidddleware } from "../middleware/authMiddleware";
import { AuthRequest } from "../middleware/authMiddleware";
import { prisma } from "../lib/prisma";

// 2. Create the router instance
const router = Router();

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get the authenticated user's profile
 *     description: Returns the profile information of the currently authenticated user.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: User information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get('/me', authMidddleware, async (req: AuthRequest, res) => {
  try {
    // 1. Check if the user is authenticated
    const userId = req.user?.id;

    // 2. Fetch the user data
    const user = await prisma.user.findUnique({
      where: {
        id: userId
      }
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // 3. Send the response
    res.status(200).json({
      id: user.id,
      email: user.email,
      name: user.name
    });

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while fetching user data",
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

// 4. Export the router
export default router;