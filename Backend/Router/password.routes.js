import express from 'express'
import pController from '../Controller/password.controller.js'

const passRoute = express.Router()
passRoute.use(express.json())

passRoute.get('/',pController.getPassword)
passRoute.post('/',pController.createPassword)

export default passRoute