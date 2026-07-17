/**
 * Profile controller
 * - getProfile: returns authenticated user's profile
 *
 * Uses lazy requires so missing model files don't break startup.
 */

const getProfile = async (req, res) => {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ error: 'Authentication required' });

    let Profile;
    try {
      Profile = require('../models/profileModel');
    } catch (e) {
      console.warn('profileModel not found; returning placeholder profile');
      return res.json({ profile: null, message: 'Profile model not implemented yet' });
    }

    const profile = await Profile.findByUserId(userId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    return res.json({ profile });
  } catch (err) {
    console.error('getProfile error', err);
    return res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

module.exports = { getProfile };
