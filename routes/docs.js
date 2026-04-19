const express = require('express');
const router = express.Router();
const { google } = require('googleapis');
const { authenticate } = require('../auth');
const googleDocsHelper = require('../utils/googleDocsHelper');

router.post('/create', authenticate, async (req, res) => {
  try {
    const { title, content } = req.body;
    const authClient = req.authClient;
    const docs = google.docs({ version: 'v1', auth: authClient });

    const document = await googleDocsHelper.createDocument(docs, title, content);
    res.status(200).json({ documentId: document.documentId, title: document.title });
  } catch (error) {
    console.error('Error creating document:', error);
    res.status(500).json({ error: 'Failed to create document' });
  }
});

router.get('/open/:documentId', authenticate, async (req, res) => {
  try {
    const { documentId } = req.params;
    const authClient = req.authClient;
    const docs = google.docs({ version: 'v1', auth: authClient });

    const document = await googleDocsHelper.getDocument(docs, documentId);
    res.status(200).json({ documentId: document.documentId, title: document.title, content: document.body.content });
  } catch (error) {
    console.error('Error opening document:', error);
    res.status(500).json({ error: 'Failed to open document' });
  }
});

module.exports = router;