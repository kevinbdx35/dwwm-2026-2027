// Wrong version 1, used by the control tests: do not copy it.
export function resultSummary(shownCount, totalCount) {
  if (shownCount === 0) {
    return 'Aucun musée ne correspond.';
  }
  return `${shownCount} musées sur ${totalCount}`;
}
