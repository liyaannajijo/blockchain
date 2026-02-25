import mongoose from 'mongoose';
const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
const routes = require('./routes');

const serviceAccount = require('./firebaseServiceAccountKey.json'); // Download this from Firebase Console

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://<YOUR_FIREBASE_PROJECT_ID>.firebaseio.com'
});

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Item = mongoose.model('Item', itemSchema);

export { Item };

const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Example: Get all items from a Firestore collection
router.get('/items', async (req, res) => {
  try {
    const snapshot = await admin.firestore().collection('items').get();
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// Use this in your React component
useEffect(() => {
  fetch('http://localhost:5000/api/items')
    .then(res => res.json())
    .then(data => setItems(data));
}, []);