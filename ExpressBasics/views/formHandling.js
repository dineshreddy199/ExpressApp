import express, { urlencoded } from 'express';
const app = express();
const PORT = 3000;

app.use(urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`Form Handling from Express`);
});

app.post('/form', (req, res) => {
    console.log(req.body);
    res.send('Form Submitted');
});

//set EJS as view Engine
app.set('view engine','ejs')
app.get('/form',(req,res)=>{
    res.render('form')
})


// app.get('/form', (req, res) => {
//     res.send(`
//         <form action="/form" method="POST">
//             <input type="text" name="username" placeholder="Enter name" />
//             <input type="text" name="password" placeholder="Enter password" />
//             <input type="submit" value="Submit" />
//         </form>
//     `);
// });



app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});
