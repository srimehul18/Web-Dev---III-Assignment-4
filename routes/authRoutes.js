
import express from 'express'
import { signup, login } from '../controllers/authController.js'
import { protect, authorizeRoles } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)

router.get('/profile', protect, (req, res) => {
    res.status(200).json({
        message: 'Protected route accessed successfully',
        user: req.user
    })
})

router.get('/admin', protect, authorizeRoles('admin'), (req, res) => {
    res.status(200).json({
        message: 'Welcome Admin'
    })
})

export default router
