const profileService = require('../services/profileService');
const { profileIdParam } = require('../validations/profileValidation');

const getProfile = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ error: 'Authentication required' });

    const { error } = profileIdParam.validate({ id: userId }, { stripUnknown: true });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const profile = await profileService.getProfileByUserId(userId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    return res.json({ profile });
  } catch (err) {
    console.error('getProfile error', err);
    return res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

module.exports = { getProfile };
