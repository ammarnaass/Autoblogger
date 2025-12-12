import express from 'express';

const router = express.Router();

// Mock database for drafts
let drafts = [];

// Get all drafts
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      drafts: drafts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching drafts',
      error: error.message,
    });
  }
});

// Get single draft
router.get('/:id', (req, res) => {
  try {
    const draft = drafts.find(d => d.id === req.params.id);
    if (!draft) {
      return res.status(404).json({
        success: false,
        message: 'Draft not found',
      });
    }
    res.json({ success: true, ...draft });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching draft',
      error: error.message,
    });
  }
});

// Create draft
router.post('/', (req, res) => {
  try {
    const { title, description, content, category } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required',
      });
    }

    const newDraft = {
      id: Date.now().toString(),
      title,
      description,
      content,
      category,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    drafts.push(newDraft);

    res.status(201).json({
      success: true,
      message: 'Draft created successfully',
      draft: newDraft,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating draft',
      error: error.message,
    });
  }
});

// Update draft
router.put('/:id', (req, res) => {
  try {
    const draft = drafts.find(d => d.id === req.params.id);
    if (!draft) {
      return res.status(404).json({
        success: false,
        message: 'Draft not found',
      });
    }

    Object.assign(draft, req.body, {
      updatedAt: new Date().toISOString(),
    });

    res.json({
      success: true,
      message: 'Draft updated successfully',
      draft,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating draft',
      error: error.message,
    });
  }
});

// Delete draft
router.delete('/:id', (req, res) => {
  try {
    const index = drafts.findIndex(d => d.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Draft not found',
      });
    }

    drafts.splice(index, 1);

    res.json({
      success: true,
      message: 'Draft deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting draft',
      error: error.message,
    });
  }
});

// Publish draft
router.post('/:id/publish', (req, res) => {
  try {
    const draft = drafts.find(d => d.id === req.params.id);
    if (!draft) {
      return res.status(404).json({
        success: false,
        message: 'Draft not found',
      });
    }

    draft.status = 'published';
    draft.publishedAt = new Date().toISOString();

    res.json({
      success: true,
      message: 'Draft published successfully',
      draft,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error publishing draft',
      error: error.message,
    });
  }
});

export default router;
