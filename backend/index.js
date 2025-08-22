const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;

// MongoDB connection URI
const mongoUri = 'mongodb+srv://Ayesha:123%21%40%23qwe@cluster0.kn8v4y0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
const databaseName = 'Cluster0';

// MongoDB client
let mongoClient;

// Function to connect to MongoDB
async function connectToDatabase() {
  if (!mongoClient) {
    mongoClient = new MongoClient(mongoUri);
    await mongoClient.connect();
    console.log('Connected to MongoDB successfully!');
  }
  return mongoClient;
}

// Predefined admin (minimal security, as requested)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@university.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin-secret-key';

// Function to ping MongoDB and console log the response
async function pingMongoDB() {
  try {
    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const result = await db.command({ ping: 1 });
    console.log('MongoDB Ping Response:', result);
    return result;
  } catch (error) {
    console.error('MongoDB Ping Error:', error);
    throw error;
  }
}

app.get('/', (req, res) => {
  res.send('server is running');
});

app.get('/health', async (req, res) => {
  try {
    const client = await connectToDatabase();
    const admin = client.db(databaseName).admin();
    await admin.ping();
    res.json({ status: 'ok', db: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

app.get('/ping', async (req, res) => {
  try {
    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const result = await db.command({ ping: 1 });
    res.json({ ok: result?.ok === 1 });
  } catch (error) {
    res.status(503).json({ ok: false, error: error.message });
  }
});

// Simple signup endpoint (no hashing, minimal validation)
app.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return res
        .status(400)
        .json({ error: 'name, email, and password must be strings' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const usersCollection = db.collection('users');

    const userDocument = {
      name,
      email,
      password, // plaintext as requested
      createdAt: new Date(),
    };

    const insertResult = await usersCollection.insertOne(userDocument);

    return res.status(201).json({
      id: insertResult.insertedId,
      name,
      email,
      createdAt: userDocument.createdAt,
    });
  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({ error: 'Failed to create user' });
  }
});

// Simple login endpoint (plaintext password check)
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'email and password must be strings' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    return res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Failed to login' });
  }
});

// Get current user's profile by email
app.get('/users/me', async (req, res) => {
  try {
    const email = String(req.query.email || '').trim();
    if (!email) {
      return res.status(400).json({ error: 'email query param is required' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne(
      { email },
      { projection: { password: 0 } }
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Normalize id and remove any redundant nested email inside profile
    const result = { id: user._id?.toString(), ...user };
    delete result._id;
    if (result.profile && typeof result.profile === 'object' && 'email' in result.profile) {
      try { delete result.profile.email; } catch {}
    }
    return res.json(result);
  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update current user's profile by email (upsert profile if user exists; else create user with profile)
app.put('/users/me', async (req, res) => {
  try {
    const { email, profile } = req.body || {};
    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'email is required' });
    }

    if (typeof profile !== 'object' || profile == null) {
      return res.status(400).json({ error: 'profile object is required' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const usersCollection = db.collection('users');

    // Match existing user (case-insensitive) to avoid duplicate key errors on upsert
    const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const existing = await usersCollection.findOne({ email: new RegExp(`^${escapeRegex(email)}$`, 'i') });

    const now = new Date();
    // Remove redundant email from nested profile
    const { email: _ignoreEmailInProfile, ...sanitizedProfile } = typeof profile === 'object' && profile != null ? profile : {};
    // Keep name at top-level, computed from profile if provided
    const computedName = `${sanitizedProfile.firstName || ''}${sanitizedProfile.lastName ? ' ' + sanitizedProfile.lastName : ''}`.trim();
    const update = {
      $set: {
        profile: sanitizedProfile,
        ...(computedName ? { name: computedName } : {}),
        updatedAt: now,
      },
      $setOnInsert: {
        email: email,
        password: '',
        createdAt: now,
      },
    };

    if (existing) {
      // Avoid conflicting updates if name field already exists in doc and computedName is empty
      if (!computedName) {
        delete update.$set.name;
      }
      const result = await usersCollection.findOneAndUpdate(
        { _id: existing._id },
        update,
        { returnDocument: 'after', projection: { password: 0 } }
      );
      // Ensure top-level name is aligned with profile names if provided
      if (computedName) {
        try { await usersCollection.updateOne({ _id: existing._id }, { $set: { name: computedName } }); } catch {}
      }
      const value = result.value || (await usersCollection.findOne({ _id: existing._id }, { projection: { password: 0 } }));
      const updated = value ? { id: value._id?.toString(), ...value } : { email: existing.email, profile: sanitizedProfile };
      if (updated._id) delete updated._id;
      return res.json(updated);
    }

    // Create new minimal user
    const insertDoc = {
      email,
      name: computedName,
      password: '',
      profile: sanitizedProfile,
      createdAt: now,
      updatedAt: now,
    };
    const insertRes = await usersCollection.insertOne(insertDoc);
    return res.json({ id: insertRes.insertedId?.toString(), ...insertDoc });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to update profile' });
  }
});

// Public: list universities for catalog/search (no admin key required)
app.get('/public/universities', async (req, res) => {
  try {
    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const universities = db.collection('universities');
    const docs = await universities.find({}).sort({ createdAt: -1 }).toArray();

    const mapped = docs.map((d) => {
      const id = d._id?.toString();
      const type = d.category || 'University';
      const location = d.country ? `${d.location || ''}${d.location ? ', ' : ''}${d.country}` : (d.location || '');
      const fitScore = d.fitScore != null ? Number(d.fitScore) : 80;
      const deadline = d.deadline || '';
      const tuition = d.tuitionFee != null ? `$${Number(d.tuitionFee).toLocaleString()}/year` : undefined;
      const acceptance = d.acceptanceRate != null ? `${Number(d.acceptanceRate)}%` : undefined;
      const field = d.field || d.fieldOfStudy || '';
      const amount = d.amount || undefined;
      return {
        id,
        name: d.name,
        type,
        location,
        fitScore,
        deadline,
        tuition,
        acceptance,
        field,
        description: d.description || '',
        amount,
      };
    });

    return res.json(mapped);
  } catch (error) {
    console.error('Public list universities error:', error);
    return res.status(500).json({ error: 'Failed to fetch universities' });
  }
});

// Public: submit application to a university
app.post('/applications', async (req, res) => {
  try {
    const body = req.body || {};
    const universityName = String(body.universityName || '').trim();
    if (!universityName) {
      return res.status(400).json({ error: 'universityName is required' });
    }

    const application = {
      universityName,
      applicant: {
        firstName: String(body.firstName || ''),
        lastName: String(body.lastName || ''),
        email: String(body.email || ''),
        phone: String(body.phone || ''),
        gpa: String(body.gpa || ''),
        major: String(body.major || ''),
        graduationYear: String(body.graduationYear || ''),
      },
      essays: {
        personalStatement: String(body.personalStatement || ''),
        whyThisProgram: String(body.whyThisProgram || ''),
        previousExperience: body.previousExperience == null ? '' : String(body.previousExperience),
      },
      createdAt: new Date(),
    };

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const applications = db.collection('applications');
    const result = await applications.insertOne(application);
    return res.status(201).json({ id: result.insertedId, ...application });
  } catch (error) {
    console.error('Create application error:', error);
    return res.status(500).json({ error: 'Failed to submit application' });
  }
});

// Admin login (predefined, returns an admin key to use in requests)
app.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'email and password must be strings' });
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    return res.status(200).json({
      id: 'admin-1',
      name: 'Admin',
      email: ADMIN_EMAIL,
      role: 'admin',
      adminKey: ADMIN_KEY,
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ error: 'Failed to login admin' });
  }
});

// Create a new university
app.post('/universities', async (req, res) => {
  try {
    // Simple admin check using header
    const headerKey = req.headers['x-admin-key'];
    if (headerKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized: admin key missing or invalid' });
    }

    const body = req.body || {};
    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const universities = db.collection('universities');

    // Accept all provided fields, with a few core ones normalized
    const doc = {
      ...body,
      name: String(body.name || ''),
      location: String(body.location || ''),
      country: String(body.country || ''),
      type: body.type == null ? '' : String(body.type),
      // Additional searchable/catalog fields
      category: body.category == null ? 'University' : String(body.category),
      field: body.field == null ? undefined : String(body.field),
      deadline: body.deadline == null ? undefined : String(body.deadline),
      amount: body.amount == null ? undefined : String(body.amount),
      applicationFee: body.applicationFee != null ? Number(body.applicationFee) : undefined,
      fitScore: body.fitScore != null ? Number(body.fitScore) : undefined,
      establishedYear: body.establishedYear != null ? Number(body.establishedYear) : undefined,
      studentCount: body.studentCount != null ? Number(body.studentCount) : undefined,
      acceptanceRate: body.acceptanceRate != null ? Number(body.acceptanceRate) : undefined,
      tuitionFee: body.tuitionFee != null ? Number(body.tuitionFee) : undefined,
      ranking: body.ranking != null ? Number(body.ranking) : undefined,
      createdAt: new Date(),
    };

    if (!doc.name || !doc.location || !doc.country) {
      return res.status(400).json({ error: 'name, location, and country are required' });
    }

    const result = await universities.insertOne(doc);
    return res.status(201).json({ id: result.insertedId?.toString(), ...doc });
  } catch (error) {
    console.error('Create university error:', error);
    return res.status(500).json({ error: 'Failed to create university' });
  }
});

// List universities (admin required)
app.get('/universities', async (req, res) => {
  try {
    const headerKey = req.headers['x-admin-key'];
    if (headerKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized: admin key missing or invalid' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const universities = db.collection('universities');
    const docs = await universities.find({}).sort({ createdAt: -1 }).toArray();
    const mapped = docs.map((d) => ({ id: d._id.toString(), ...d, _id: undefined }));
    return res.json(mapped);
  } catch (error) {
    console.error('List universities error:', error);
    return res.status(500).json({ error: 'Failed to fetch universities' });
  }
});

// Update university by id (admin required)
app.put('/universities/:id', async (req, res) => {
  try {
    const headerKey = req.headers['x-admin-key'];
    if (headerKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized: admin key missing or invalid' });
    }

    const { id } = req.params;
    let objectId;
    try {
      objectId = new ObjectId(String(id));
    } catch {
      return res.status(400).json({ error: 'Invalid id' });
    }

    const body = req.body || {};
    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const universities = db.collection('universities');

    const updateDoc = {
      name: body.name != null ? String(body.name) : undefined,
      location: body.location != null ? String(body.location) : undefined,
      country: body.country != null ? String(body.country) : undefined,
      type: body.type != null ? String(body.type) : undefined,
      establishedYear: body.establishedYear != null ? Number(body.establishedYear) : undefined,
      studentCount: body.studentCount != null ? Number(body.studentCount) : undefined,
      acceptanceRate: body.acceptanceRate != null ? Number(body.acceptanceRate) : undefined,
      tuitionFee: body.tuitionFee != null ? Number(body.tuitionFee) : undefined,
      ranking: body.ranking != null ? Number(body.ranking) : undefined,
      website: body.website != null ? String(body.website) : undefined,
      description: body.description != null ? String(body.description) : undefined,
      category: body.category != null ? String(body.category) : undefined,
      field: body.field != null ? String(body.field) : undefined,
      deadline: body.deadline != null ? String(body.deadline) : undefined,
      amount: body.amount != null ? String(body.amount) : undefined,
      applicationFee: body.applicationFee != null ? Number(body.applicationFee) : undefined,
      fitScore: body.fitScore != null ? Number(body.fitScore) : undefined,
      updatedAt: new Date(),
    };

    // Remove undefined to avoid overwriting
    Object.keys(updateDoc).forEach((k) => updateDoc[k] === undefined && delete updateDoc[k]);

    let result = await universities.findOneAndUpdate(
      { _id: objectId },
      { $set: updateDoc },
      { returnDocument: 'after' }
    );

    // Fallback: try to match by unique-ish tuple if id lookup failed
    if (!result.value) {
      const altFilter = {
        name: updateDoc.name != null ? updateDoc.name : undefined,
        location: updateDoc.location != null ? updateDoc.location : undefined,
        country: updateDoc.country != null ? updateDoc.country : undefined,
      };
      Object.keys(altFilter).forEach((k) => altFilter[k] === undefined && delete altFilter[k]);
      if (Object.keys(altFilter).length > 0) {
        result = await universities.findOneAndUpdate(
          altFilter,
          { $set: updateDoc },
          { returnDocument: 'after' }
        );
      }
    }

    if (!result.value) {
      return res.status(404).json({ error: `University not found for id ${id}` });
    }

    const updated = { id: result.value._id.toString(), ...result.value };
    delete updated._id;
    return res.json(updated);
  } catch (error) {
    console.error('Update university error:', error);
    return res.status(500).json({ error: 'Failed to update university' });
  }
});

// List users (admin required)
app.get('/users', async (req, res) => {
  try {
    const headerKey = req.headers['x-admin-key'];
    if (headerKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized: admin key missing or invalid' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const users = db.collection('users');
    const docs = await users.find({}, { projection: { password: 0 } }).sort({ createdAt: -1 }).toArray();
    const mapped = docs.map((d) => ({ id: d._id.toString(), ...d, _id: undefined }));
    return res.json(mapped);
  } catch (error) {
    console.error('List users error:', error);
    return res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// List applications (admin required)
app.get('/applications', async (req, res) => {
  try {
    const headerKey = req.headers['x-admin-key'];
    if (headerKey !== ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized: admin key missing or invalid' });
    }

    const client = await connectToDatabase();
    const db = client.db(databaseName);
    const applications = db.collection('applications');
    const docs = await applications
      .find({}, { projection: {} })
      .sort({ createdAt: -1 })
      .toArray();

    const mapped = docs.map((d) => ({
      id: d._id?.toString(),
      universityName: d.universityName,
      applicant: d.applicant,
      essays: d.essays ? { hasPersonalStatement: !!d.essays.personalStatement, hasWhyThisProgram: !!d.essays.whyThisProgram, hasPreviousExperience: !!d.essays.previousExperience } : undefined,
      createdAt: d.createdAt,
    }));
    return res.json(mapped);
  } catch (error) {
    console.error('List applications error:', error);
    return res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

app.listen(port, async () => {
  console.log(`Server listening on http://localhost:${port}`);
  
  // Connect to MongoDB and ping by default when server starts
  try {
    await pingMongoDB();
  } catch (error) {
    console.error('Failed to connect to MongoDB on startup:', error);
  }
});


