// Wrong version 2, used by the control tests: do not copy it.
export function resultSummary(shownCount, totalCount) {
  if (shownCount === 1) {
    return `1 musée sur ${totalCount}`;
  }
  return `${shownCount} musées sur ${totalCount}`;
}
