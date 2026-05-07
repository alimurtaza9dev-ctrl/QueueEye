export function calcETA(myToken, currentToken, avgMinPerToken = 3) {
  if (!myToken || !currentToken) return 'Calculating...';
  const diff = myToken - currentToken;
  if (diff <= 0) return '🚨 Your turn NOW! Go to counter!';
  const mins = diff * avgMinPerToken;
  if (mins > 60) {
    const hrs = Math.floor(mins / 60);
    const remaining = mins % 60;
    return `⏳ Your turn in ~${hrs}hr ${remaining}min. Stay home for now.`;
  }
  if (mins > 20) return `🚶 Your turn in ~${mins} mins. Leave home now!`;
  return `🏃 Your turn in ~${mins} mins. Head to counter!`;
}

export function getCrowdWarning(crowdSize) {
  if (!crowdSize) return null;
  if (crowdSize > 80) return '🔴 Very long queue (80+ people). Come tomorrow.';
  if (crowdSize > 50) return '🟡 Long queue (~' + crowdSize + ' people). Expect wait.';
  if (crowdSize > 20) return '🟢 Moderate queue. Good time to visit.';
  return '✅ Short queue! Great time to go.';
}