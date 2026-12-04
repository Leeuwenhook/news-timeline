const getClips = require('./clips.js');
module.exports = () => {
  const years = [];
  for (const clip of getClips()) {
    let year = years.at(-1);
    if (!year || year.name !== clip.year) years.push(year = { name: clip.year, months: [] });
    let month = year.months.at(-1);
    if (!month || month.name !== clip.month) year.months.push(month = { name: clip.month, clips: [] });
    month.clips.push(clip);
  }
  return years;
};
