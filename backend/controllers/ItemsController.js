const MasterItem = require("../models/MasterItem");
const MasterCategory = require("../models/MasterCategory");
exports.getItems = async (req, res) => {
  const { categoryId } = req.params;

  const items = await MasterItem.find({ categoryId });

  res.json({
    status: 1,
    data: items
  });
};

exports.createItem = async (req, res) => { try {
    const { categoryId } = req.body;
    const name=String(req.body.name||"").trim();
    if(!name)return res.status(400).json({message:"Name required"});
    if(await MasterItem.exists({categoryId,name:{$regex:"^"+name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$",$options:"i"}}))return res.status(409).json({message:"Item already exists"});
  
    const category = await MasterCategory.findById(categoryId);
  
    if (!category) {
      return res.status(400).json({
        status: 0,
        message: "Category not found"
      });
    }
  
    const code = await generateCode(category);
  
    const item = await MasterItem.create({
      categoryId,
      name,
      code
    });
  
    res.json({
      status: 1,
      data: item
    });
  }catch(e){res.status(400).json({message:e.message});}};

  exports.updateItem = async (req, res) => { try {
    const existing=await MasterItem.findById(req.params.id);
    if(!existing)return res.status(404).json({message:"Not found"});
    const changes={};
    if(req.body.name!==undefined){changes.name=String(req.body.name).trim();if(!changes.name)return res.status(400).json({message:"Name required"});if(await MasterItem.exists({_id:{$ne:existing._id},categoryId:existing.categoryId,name:{$regex:"^"+changes.name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$",$options:"i"}}))return res.status(409).json({message:"Duplicate item"});}
    if(req.body.status!==undefined)changes.status=req.body.status;
    const updated = await MasterItem.findByIdAndUpdate(
      req.params.id,
      changes,
      { new: true, runValidators:true }
    );
  
    res.json({ status: 1, data: updated });
  }catch(e){res.status(400).json({message:e.message});}};

  exports.deleteItem = async (req, res) => { try {
    if(await require("../models/HSCode").exists({industry:req.params.id}))return res.status(409).json({message:"Industry is in use; deactivate instead"});
    await MasterItem.findByIdAndDelete(req.params.id);
  
    res.json({
      status: 1,
      message: "Deleted"
    });
  }catch(e){res.status(400).json({message:e.message});}};

exports.getCategories = async (req, res) => {
    const data = await MasterCategory.find();
    res.json({ status: 1, data });
  };
  
  exports.createCategory = async (req, res) => {
    const { name, key, prefix } = req.body;
  
    const data = await MasterCategory.create({
      name,
      key,
      prefix
    });
  
    res.json({ status: 1, data });
  };


const generateCode = async (category) => {
  const count = await MasterItem.countDocuments({
    categoryId: category._id
  });

  const next = require("crypto").randomUUID();

  return `${category.prefix}-${String(next).padStart(3, "0")}`;
};