```javascript
const { google } = require('googleapis');

/**
 * Create a new Google Document
 * @param {string} title - The title of the document
 * @param {string} auth - The authenticated OAuth2 client
 * @returns {Promise<object>} - The created document object
 */
async function createDocument(title, auth) {
  const docs = google.docs({ version: 'v1', auth });
  try {
    const response = await docs.documents.create({
      requestBody: {
        title,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating document:', error);
    throw new Error('Failed to create document');
  }
}

/**
 * Get the content of a Google Document
 * @param {string} documentId - The ID of the document
 * @param {string} auth - The authenticated OAuth2 client
 * @returns {Promise<object>} - The document content
 */
async function getDocumentContent(documentId, auth) {
  const docs = google.docs({ version: 'v1', auth });
  try {
    const response = await docs.documents.get({
      documentId,
    });
    return response.data;
  } catch (error) {
    console.error('Error retrieving document content:', error);
    throw new Error('Failed to retrieve document content');
  }
}

/**
 * Insert text into a Google Document
 * @param {string} documentId - The ID of the document
 * @param {string} text - The text to insert
 * @param {string} auth - The authenticated OAuth2 client
 * @param {number} [index=1] - The index to insert the text at
 * @returns {Promise<void>}
 */
async function insertText(documentId, text, auth, index = 1) {
  const docs = google.docs({ version: 'v1', auth });
  try {
    await docs.documents.batchUpdate({
      documentId,
      requestBody: {
        requests: [
          {
            insertText: {
              location: {
                index,
              },
              text,
            },
          },
        ],
      },
    });
  } catch (error) {
    console.error('Error inserting text:', error);
    throw new Error('Failed to insert text');
  }
}

module.exports = {
  createDocument,
  getDocumentContent,
  insertText,
};
```