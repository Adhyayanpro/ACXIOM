export const generateMembershipNumber = () => {
  return 'MEM-' + Date.now().toString().slice(-8);
};

export const calculateExpiryDate = (duration) => {
  const now = new Date();
  const months = {
    '6months': 6,
    '1year': 12,
    '2years': 24,
  };
  
  const monthsToAdd = months[duration] || 6;
  now.setMonth(now.getMonth() + monthsToAdd);
  return now;
};

export const isValidDuration = (duration) => {
  return ['6months', '1year', '2years'].includes(duration);
};
