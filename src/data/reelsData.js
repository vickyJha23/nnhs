/** Short videos from the school's official YouTube channel (thumbnails stored locally). */
export const reels = [
  { id: '-J1yZSTV7DE', title: 'Science Exhibition' },
  { id: 'TpSNjnAM_nM', title: 'Sports Day 2025' },
  { id: 'WUPZTi9zkCg', title: 'Ganesh Chaturthi 2025' },
  { id: '2oz-sgYTID0', title: 'Independence Day' },
  { id: '5Mgvm4lUDv8', title: 'Drawing Competition' },
  { id: 'tpGONkvvnDM', title: 'Ground Formation' },
  { id: '5O5J-oS3KmY', title: 'School Picnic 2024' },
  { id: '2z5WQkTj244', title: 'Talent Competition' },
  { id: 'labbi0N4oGw', title: 'Teachers’ Day' },
  { id: 'shA_OD3AmXA', title: 'Making Rakhi' },
  { id: 'E807wF4OBZg', title: 'Kite Festival' },
  { id: 'lPgoSxyjkLY', title: 'Our School' },
].map((r) => ({ ...r, thumb: `/images/reels/${r.id}.webp` }))
