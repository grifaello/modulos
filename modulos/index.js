import express from 'express'

import { aritmeticos } from './ex1.js'
import { ifElse } from './ex2.js'
import { logicos } from './ex3.js'
import { relacionais } from './ex4.js'
import { repeticao } from './ex5.js'
import { switchCase } from './ex6.js'
import { variaveis } from './ex7.js'
import { vetor } from './ex8.js'

const app = express()

app.get('/ex1', (req, res) => {
    res.send(aritmeticos(10, 5))
})

app.get('/ex2', (req, res) => {
    res.send(ifElse(7))
})

app.get('/ex3', (req, res) => {
    res.send(logicos(5, 4))
})

app.get('/ex4', (req, res) => {
    res.send(relacionais(5, 4))
})

app.get('/ex5', (req, res) => {
    res.send(repeticao())
})

app.get('/ex6', (req, res) => {
    res.send(switchCase(2))
})

app.get('/ex7', (req, res) => {
    res.send(variaveis())
})

app.get('/ex8', (req, res) => {
    res.send(vetor())
})

 app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
  })