
export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const { title, description, uploadedBy } = req.body;
    const url = `/uploads/${req.file.filename}`;
    const media = await Media.create({ url, title, description, uploadedBy });
    res.status(201).json(media);
  } catch (err) {
    res.status(400).json({ message: 'Media upload failed', error: err.message });
  }
};

export const getMedia = async (req, res) => {
  try {
    const media = await Media.find();
    res.json(media);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch media' });
  }
};

export const publishMedia = async (req, res) => {
  try {
    const media = await Media.findByIdAndUpdate(req.params.id, { published: true }, { new: true });
    res.json(media);
  } catch (err) {
    res.status(400).json({ message: 'Failed to publish media' });
  }
};

export const unpublishMedia = async (req, res) => {
  try {
    const media = await Media.findByIdAndUpdate(req.params.id, { published: false }, { new: true });
    res.json(media);
  } catch (err) {
    res.status(400).json({ message: 'Failed to unpublish media' });
  }
};
