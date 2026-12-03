
const User = require("../models/user");

const Role = require("../models/Role");

exports.createUser = async (req, res) => {
  try {
    const { name, email, role, status } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({
        status: 0,
        message: "Email already exists"
      });
    }
    const roleDoc = await Role.findOne({ name: role });

    if (!roleDoc) {
      return res.status(400).json({
        status: 0,
        message: "Invalid role"
      });
    }

    const user = await User.create({
      name,
      email,
      roleId: roleDoc._id, // ✅ FIX
      status
    });

    res.json({
      status: 1,
      message: "User created successfully",
      data: user
    });

  } catch (err) {
    res.status(500).json({
      status: 0,
      message: err.message
    });
  }
};


exports.getUsers = async (req, res) => {
    try {
      const { search = "", page = 1, limit = 10 } = req.query;
  
      const Role = require("../models/Role");
      const normalRole = await Role.findOne({ name: /^user$/i }).select("_id");
      const query = {
        name: { $regex: search, $options: "i" },
        roleId: normalRole ? normalRole._id : { $in: [] }
      };
  
      const users = await User.find(query)
      .select("-password")
      .populate("roleId", "name")
      .sort({createdAt:-1,_id:-1})
      .skip((page - 1) * limit)
      .limit(Number(limit));
      
      const { withActiveSubscriptions } = require("../services/adminActiveSubscriptions");
      const enrichedUsers = await withActiveSubscriptions(users);
      const total = await User.countDocuments(query);
  
      res.json({
        status: 1,
        message: "Success",
        data: {
          users: enrichedUsers,
          pagination: {
            total,
            page: Number(page),
            limit: Number(limit),
            pages: Math.ceil(total / limit)
          }
        }
      });
  
    } catch (err) {
      res.status(500).json({
        status: 0,
        message: err.message
      });
    }
  };

  exports.deleteUser = async (req, res) => {
    try {
      // Restrict this action to customer USER accounts and preserve linked records.
      const role = await Role.findOne({name:"user"});
      if (!role) return res.status(503).json({message:"User role not configured"});
      const user = await User.findOne({_id:req.params.id,roleId:role._id,isInternalStaff:{$ne:true}});
      if (!user) return res.status(404).json({message:"Customer user not found"});
      user.status="inactive";
      user.accountStatus="Inactive";
      user.sessionVersion=Number(user.sessionVersion||0)+1;
      await user.save();
      await require('../services/businessNotification').business(req,{userId:user._id,title:'Account deactivated',message:`Your account has been deactivated.`,type:'User',admin:true});
res.json({status:1,message:"Customer deactivated; records retained for audit"});
  
    } catch (err) {
      res.status(500).json({
        status: 0,
        message: err.message
      });
    }
  };

  exports.updateUser = async (req, res) => {
    try {
      const { role, ...rest } = req.body;
  
      let updateData = { ...rest };
  
      if (role) {
        const roleDoc = await Role.findOne({ name: role });
  
        if (!roleDoc) {
          return res.status(400).json({
            status: 0,
            message: "Invalid role"
          });
        }
  
        updateData.roleId = roleDoc._id;
      }
  
      const updated = await User.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      ).select("-password");
  
      await require('../services/businessNotification').business(req,{userId:updated?._id,title:'Account updated',message:`Your account details have been updated.`,type:'User',admin:true});
res.json({
        status: 1,
        message: "User updated successfully",
        data: updated
      });
  
    } catch (err) {
      res.status(500).json({
        status: 0,
        message: err.message
      });
    }
  };

  exports.getUserById = async (req, res) => {
    try {
      const user = await User.findById(req.params.id)
        .select("-password")
        .populate("roleId", "name"); // 🔥 role name bhi aa jayega
  
      if (!user) {
        return res.status(404).json({
          status: 0,
          message: "User not found"
        });
      }
  
      res.json({
        status: 1,
        data: user
      });
  
    } catch (err) {
      res.status(500).json({
        status: 0,
        message: err.message
      });
    }
  };

  exports.toggleStatus = async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
  
      user.status = user.status === "active" ? "inactive" : "active";
      await user.save();
  
      await require('../services/businessNotification').business(req,{userId:user._id,title:'Account status changed',message:`Your account status is now ${user.status}.`,type:'User',admin:true});
res.json({
        status: 1,
        message: "User status updated",
        data: user
      });
  
    } catch (err) {
      res.status(500).json({
        status: 0,
        message: err.message
      });
    }
  };

  const bcrypt = require("bcryptjs");

exports.resetUserPassword = async (req, res) => {
  try {
    const { password, reason } = req.body;

    if (typeof password!=="string" || password.length<12 || Buffer.byteLength(password)>72 || !String(reason||"").trim()) {
      return res.status(400).json({
        status: 0,
        message: "Password (12–72 bytes) and reason required"
      });
    }
    const regex = /^[\s\S]{12,}$/;
    if (!regex.test(password)) {
      return res.status(400).json({
        status: 0,
        message: "Password must contain at least 12 characters"
      });
    }

    const hashed = await bcrypt.hash(password, 10);

    const role=await Role.findOne({name:/^user$/i});
    const target=role && await User.findOneAndUpdate({_id:req.params.id,roleId:role._id,isInternalStaff:{$ne:true}},{$set:{password:hashed},$inc:{sessionVersion:1}});
    if(!target)return res.status(404).json({message:"Customer user not found"});

    await require('../services/businessNotification').business(req,{userId:req.params.id,title:'Password reset',message:`Your password was reset by staff. Contact support if unexpected.`,type:'User',admin:true});
res.json({
      status: 1,
      message: "Password reset successfully"
    });

  } catch (err) {
    res.status(500).json({
      status: 0,
      message: err.message
    });
  }
};

exports.sendInvite = async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
  
      if (!user) {
        return res.status(404).json({
          status: 0,
          message: "User not found"
        });
      }
      const inviteLink = `https://yourapp.com/invite/${user._id}`;
  
      console.log("Invite link:", inviteLink);
  
      res.json({
        status: 1,
        message: "Invite link sent successfully",
        data: {
          inviteLink
        }
      });
  
    } catch (err) {
      res.status(500).json({
        status: 0,
        message: err.message
      });
    }
  };