import express from "express"
import { prisma } from "../lib/prisma"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const router = express.Router()

/**
 * @swagger
 * /api/register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       '201':
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RegisterResponse'
 *       '400':
 *         $ref: '#/components/responses/BadRequest'
 *       '409':
 *         $ref: '#/components/responses/Conflict'
 *       '500':
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body

    if (!email || typeof email !== 'string' || email.length < 5) {
      return res.status(400).json({
        message: 'Something is wrong with the email'
      })
    }

    if (!password || typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        message: 'Something is wrong with the password'
      })
    }

    if (!name || typeof name !== 'string' || name.length < 2) {
      return res.status(400).json({
        message: 'Something is wrong with the name'
      })
    }

    const user = await prisma.user.findUnique({
      where: {
        email: email.toLowerCase()
      }
    })

    if (user) {
      return res.status(409).json({
        message: "User with this email already exists"
      })
    }

    const newUser = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        name,
        password: bcrypt.hashSync(password, 10)
      }
    })

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name
      }
    })

  } catch (error) {
    res.status(500).json({
      message: "An error occurred during registration",
      error: error instanceof Error ? error.message : "Unknown error"
    })
  }
})

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Authenticate a user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       '200':
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       '400':
 *         $ref: '#/components/responses/BadRequest'
 *       '401':
 *         $ref: '#/components/responses/Unauthorized'
 *       '500':
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || typeof email !== 'string' || email.length < 5) {
      return res.status(400).json({
        message: 'Something is wrong with the email'
      })
    }

    if (!password || typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        message: 'Something is wrong with the password'
      })
    }

    const user = await prisma.user.findUnique({
      where: {
        email: email.toLowerCase()
      }
    })

    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({
        message: "Invalid email or password"
      })
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    )

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      },
      token
    })

  } catch (error) {
    res.status(500).json({
      message: "An error occurred during login",
      error: error instanceof Error ? error.message : "Unknown error"
    })
  }
})

export default router