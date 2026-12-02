import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../utils/mockStore.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'capstone_secret_jwt_key_2026_987654321', {
    expiresIn: '30d'
  });
};

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    const cleanEmail = email.toLowerCase().trim();

    if (getDbStatus()) {
      const userExists = await User.findOne({ email: cleanEmail });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }

      const user = await User.create({
        name,
        email: cleanEmail,
        password,
        role: role && ['admin', 'customer'].includes(role) ? role : 'customer'
      });

      return res.status(201).json({
        success: true,
        message: 'Account registered successfully',
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          token: generateToken(user._id)
        }
      });
    } else {
      // Memory Store fallback
      const userExists = memoryStore.users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }

      const newUser = {
        _id: 'usr_' + Date.now(),
        name,
        email: cleanEmail,
        password: bcrypt.hashSync(password, 10),
        role: role && ['admin', 'customer'].includes(role) ? role : 'customer',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
        addresses: [],
        createdAt: new Date()
      };

      memoryStore.users.push(newUser);

      return res.status(201).json({
        success: true,
        message: 'Account registered successfully',
        data: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          avatar: newUser.avatar,
          token: generateToken(newUser._id)
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const cleanEmail = email.toLowerCase().trim();

    if (getDbStatus()) {
      const user = await User.findOne({ email: cleanEmail }).select('+password');
      if (user && (await user.matchPassword(password))) {
        return res.json({
          success: true,
          message: 'Login successful',
          data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            token: generateToken(user._id)
          }
        });
      }
    } else {
      const user = memoryStore.users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (user && bcrypt.compareSync(password, user.password)) {
        return res.json({
          success: true,
          message: 'Login successful',
          data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            token: generateToken(user._id)
          }
        });
      }
    }

    res.status(401).json({ success: false, message: 'Invalid email or password' });
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      return res.json({ success: true, data: user });
    } else {
      const user = memoryStore.users.find((u) => u._id.toString() === req.user._id.toString());
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      const { password, ...userData } = user;
      return res.json({ success: true, data: userData });
    }
  } catch (error) {
    next(error);
  }
};

export const updateUserProfile = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const user = await User.findById(req.user._id).select('+password');
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      user.name = req.body.name || user.name;
      user.avatar = req.body.avatar || user.avatar;
      if (req.body.email) user.email = req.body.email.toLowerCase();
      if (req.body.password) user.password = req.body.password;

      const updated = await user.save();
      return res.json({
        success: true,
        message: 'Profile updated successfully',
        data: {
          _id: updated._id,
          name: updated.name,
          email: updated.email,
          role: updated.role,
          avatar: updated.avatar,
          token: generateToken(updated._id)
        }
      });
    } else {
      const user = memoryStore.users.find((u) => u._id.toString() === req.user._id.toString());
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (req.body.name) user.name = req.body.name;
      if (req.body.avatar) user.avatar = req.body.avatar;
      if (req.body.email) user.email = req.body.email.toLowerCase();
      if (req.body.password) user.password = bcrypt.hashSync(req.body.password, 10);

      return res.json({
        success: true,
        message: 'Profile updated successfully',
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          token: generateToken(user._id)
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

export const addOrUpdateAddress = async (req, res, next) => {
  try {
    const { street, city, state, postalCode, country, phone, isDefault } = req.body;
    if (!street || !city || !state || !postalCode) {
      return res.status(400).json({ success: false, message: 'Please provide full address details' });
    }

    if (getDbStatus()) {
      const user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (isDefault) {
        user.addresses.forEach((a) => (a.isDefault = false));
      }
      user.addresses.push({ street, city, state, postalCode, country: country || 'India', phone, isDefault: isDefault || user.addresses.length === 0 });
      await user.save();
      return res.status(201).json({ success: true, message: 'Address saved successfully', data: user.addresses });
    } else {
      const user = memoryStore.users.find((u) => u._id.toString() === req.user._id.toString());
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (isDefault) {
        user.addresses.forEach((a) => (a.isDefault = false));
      }
      const newAddr = {
        _id: 'addr_' + Date.now(),
        street,
        city,
        state,
        postalCode,
        country: country || 'India',
        phone: phone || '',
        isDefault: isDefault || user.addresses.length === 0
      };
      user.addresses.push(newAddr);
      return res.status(201).json({ success: true, message: 'Address saved successfully', data: user.addresses });
    }
  } catch (error) {
    next(error);
  }
};
