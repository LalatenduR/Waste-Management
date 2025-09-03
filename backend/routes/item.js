
const express = require('express');
const Item = require('../models/Item');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { uploadImage } = require('../services/imagekitService');
const router = express.Router();
const User = require('../models/User');
const { checkEnvVariables } = require('../services/imagekitService');

router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { title, description, category } = req.body;
    let imageUrl = '';
    let imageKitFileId = '';
    if (req.file) {
      const uploadResult = await uploadImage(req.file);
      imageUrl = uploadResult.url;
      imageKitFileId = uploadResult.fileId;
    }


    const newItem = new Item({
      title,
      description,
      category,
      imageUrl,
      imageKitFileId,
      owner: req.user.id,
    });

    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

router.get('/', async (req, res) => {
  try {
    const items = await Item.find({ status: 'available' }).populate('owner', 'username');
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

router.post('/:id/claim', authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (item.status !== 'available') return res.status(400).json({ message: 'Item already claimed' });

    // Check if the user is trying to claim their own item
    if (item.owner.toString() === req.user.id) {
      return res.status(400).json({ message: 'You cannot claim your own item' });
    }

    item.status = 'claimed';
    // Get the username of the claiming user
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    if (user) {
      item.claimedByUsername = user.username;
    }
    await item.save();

    res.json({ message: 'Item claimed successfully', item });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    // Check if the user is the owner of the item
    if (item.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You are not authorized to delete this item' });
    }

    const imageKitFileId = item.imageKitFileId;
    if (imageKitFileId) {
      await deleteImageFromImageKit(imageKitFileId);
    }

    await Item.deleteOne({ _id: item._id });

    res.status(200).json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

function extractImageId(imageUrl) {
  if (!imageUrl) return null;
  try {
    const url = new URL(imageUrl);
    return url.pathname.startsWith('/') ? url.pathname.slice(1) : url.pathname;
  } catch (error) {
    console.error("Error extracting image ID:", error);
    return null;
  }
}

async function deleteImageFromImageKit(imageId) {
  try {
    const { deleteImage } = require('../services/imagekitService');
    await deleteImage(imageId);
    console.log("Image deleted from ImageKit:", imageId);
    
  } catch (error) {
    console.error("Error deleting image from ImageKit:", error);
  }
}

//Generate a function for getting only item from the logined user
router.get('/my-items', authMiddleware, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.id }).populate('owner');
    const sanitizedItems = items.map(item => {
      const owner = { ...item.owner._doc }; // copy the populated owner
      delete owner.passwordHash;           // remove password
      return { ...item._doc, owner };
    });
    res.json(sanitizedItems);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Get items claimed by the logged-in user
router.get('/claimed', authMiddleware, async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const items = await Item.find({ claimedByUsername: user.username }).populate('owner', 'username');
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});


module.exports = router;
