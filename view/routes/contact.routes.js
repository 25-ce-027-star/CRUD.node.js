import express from "express"
import { addcontact, addcontactpage, deletecontact, getcontacts, getcontact, updatecontact, updatecontactpage } from "../../controller/contect.controller.js"
const router = express.Router()

router.get('/', getcontacts)
router.get('/show-contect/:id', getcontact)
router.get('/add-contect', addcontactpage)
router.post('/add-contect', addcontact)
router.get('/update-contect/:id', updatecontactpage)
router.post('/update-contect', updatecontact)
router.post('/delete-contect', deletecontact)

export default router