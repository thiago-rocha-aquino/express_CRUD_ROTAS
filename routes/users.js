const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

//CRUD 
router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getUsersByID);
router.post('/', usersController.creatUser);
router.put('/:id', usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

module.exports = router;