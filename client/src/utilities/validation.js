export const validateCombo = ({ size, material, handle, lid }) => {
  if (material === 'Rubber' && lid === 'Lock Lid') {
    return 'Rubber buckets cannot have a Lock Lid — rubber does not support locking mechanisms.'
  }
  if (size === 'Small' && handle === 'Double') {
    return 'Small buckets cannot have Double Handles — not enough rim space.'
  }
  return null
}
