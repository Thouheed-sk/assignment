import Router from 'express'
import { getAllUsers, createUser, updateUser, deleteUser } from '../../service/service.js'

const router =  Router();


// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create user
router.post('/', async (req, res) => {
  try {
    const result = await createUser(req.body);
    res.status(result.statusCode).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update user
router.put('/:id', async (req, res) => {
  try {
    const result = await updateUser(req.params.id, req.body);
    res.status(result.statusCode).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    const result = await deleteUser(req.params.id);
    res.status(result.statusCode).json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// router.get('/getAllusers')
// router.post('/createUser',validate(userValidationSchema))
// router.put('/updateUser/:userId')
// router.delete('/deleteUser/:userId')

export default router
