const express = require('express')
const bodyParser = require('body-parser')
const app = express()
app.use(bodyParser.urlencoded())
app.use(bodyParser.json())

app.use(express.static('img'))

const port = process.env.PORT || 3000

app.set('view engine', 'ejs')
app.set('views', './views')

const data_list = [
    {
        id: 1, name: 'John Doe', email: 'johndoe@example.com'
    },
    {
        id: 2, name: 'Jane Smith', email: 'janesmith@example.com'
    },
    {
        id: 3, name: 'Alice Johnson', email: 'alicejohnson@example.com'
    },
]

app.get('/api/data_list', (req, res) => {
    res.json(data_list)
})

app.post('/api/data_list', (req, res) => {
    const data = {
        ...req.body,
        id: data_list.length > 0 ? Math.max(...data_list.map(d => d.id)) + 1 : 1,
    }
    data_list.push(data)
    res.json(data)
})

app.put('/api/data_list/:id', (req, res) => {
    const data = req.body
    const id = req.params.id
    const found = data_list.find(t => t.id === parseInt(id))
    found.completed = data.completed
    res.json(found)
})

app.delete('/api/data_list/:id', (req, res) => {
    const id = req.params.id
    const index = data_list.findIndex(t => t.id === parseInt(id));
    if (index === -1) {
        return res.status(404).send('Not Found');
    }
    
    const [deleteDataList] = data_list.splice(index, 1)
    res.status(204).send()
})

app.get('/data_list', (req, res) => {
    res.render('data_list', {
        title: '23127119',
        data_list: data_list
    })
})

app.get('/', (req, res) => {
    res.render('index', {title: '23127119'})
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})