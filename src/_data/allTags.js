const clips = require('./clips.js');
module.exports = () => [...new Set(clips().flatMap(clip => clip.tags))].sort((a, b) => a.localeCompare(b, 'zh'));
