//BACKEND RULEST TO WRITE CODE

//STEP 1: Import All the modules whatever is needed for your backend setup
//Steps to import module after installing.

//Synatx -  require('module-name')
//example -   require('express')

const express   =  require('express')


//STEP 2: Create express function/application using express() - comes alomg with express module

const app  =  express()  //To Build API

//Middleware - Security Layer


//Step 3 : Build Routes/Path - Address - URL : API
//synatx  app.methodName('Path-Own API Address', function(req,res){  task }  )

//get method - Get the data

app.get('/',function(req,res){
    res.send('Good Evening Backend API is Running')
})


app.get('/login',function(req,res){
    res.send('Good Evening - Please Login First')
})

app.get('/register',function(req,res){
    res.send('Good Evening - Please Resgiter First')
})


//Post - send the data to server(from frontend we will get the data)
app.post('/cart',(req,res)=>{
    res.send('Order Confirmed')
})



//Step 4 : Start The Backend server by using app.listen()
//Synatx : app.listen(PORT_Number, function(){ })

//Port Number 3000,5000,8000,9000

app.listen(3000,()=>{
    console.log('Backend Running - http://localhost:3000  ')
})