const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/Pizzadb")
.then(()=>console.log("Mongodb connected"))
.catch(err=>console.log(err));

const pizzaschema= new mongoose.Schema(
    {
        id:Number,
        type: String,
        name: String,
  price: Number,
  image: String,
  description: String,
  ingredients: [
    {
      id: String,
      iname: String
    }
  ],
  topping: [
    {
      id: String,
      tname: String,
      price: Number
    }
  ]

    }
);

const IngredientSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  tname: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  }
});
const Ingredients=mongoose.model('Ingredients', IngredientSchema,'Ingredients');
const Pizza=mongoose.model("Pizza",pizzaschema,"Pizza");

app.get('/api/pizza',async (req,res)=>{
    try{
        const piz=await Pizza.find();
        res.json(piz);
    }
    catch{
        res.json({message:"No data found"});
    }
})

app.get('/api/ingredients',async (req,res)=>{
    try{
        const ing=await Ingredients.find();
        res.json(ing);
    }
    catch{
        res.json({message:"No data found"});
    }
})

app.post('/api/pizza',async (req,res)=>{
    try{
        const pizz=new Pizza(req.body);
        await pizz.save();
        res.json(pizz);
    }
    catch{
        res.json({message:"Cannot add data"});
    }
})

app.delete('/api/pizza/:id',async (req,res)=>{
    try{
        const pizz=Pizza.findByIdAndDelete(req.params.id);
        res.json({message:"Deleted successfully"});
    }
    catch{
        res.json({message:"Cannot add data"});
    }
})


app.post('/api/cart/details', async (req, res) => {
  try {
    const { items } = req.body; // [{id, type, qty}]
    if (!items || !Array.isArray(items)) return res.status(400).json({ message: "Invalid cart items" });

    const cartDetails = [];

    for (const item of items) {
      let data;

      if (item.type === 'pizza') {
        // Find pizza using DB id field
        data = await Pizza.findOne({ id: item.id }).lean();
      } else if (item.type === 'ingredient') {
        // Find ingredient using DB id field
        data = await Ingredients.findOne({ id: item.id }).lean();
      }

      if (data) {
        data.qty = item.qty || 1;
        data.type = item.type;
        data.total = (data.price || 0) * data.qty;
        cartDetails.push(data);
      }
    }

    res.json(cartDetails);

  } catch (err) {
    console.error("Cart Details Error:", err);
    res.status(500).json({ message: "Failed to fetch cart details" });
  }
});




app.listen(3000,()=>{
    console.log(`Server is running on port ${3000}`);
})