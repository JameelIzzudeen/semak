import express from 'express';
import usersRoutes from './users/users.routes.js'

const router = express.Router();

router.use('/users', usersRoutes);

router.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' })
})

export default router;