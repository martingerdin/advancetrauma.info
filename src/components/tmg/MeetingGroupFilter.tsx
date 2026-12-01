import type { MeetingGroupId } from '../../lib/meetings'
import meetingsStore from '../../stores/meetings-store'

/** Checkbox that toggles a meeting-group filter on the shared meetings store. */
export default function MeetingGroupFilter({
  groupId,
  label,
}: {
  groupId: MeetingGroupId
  label: string
}) {
  return (
    <label class="filters__checkbox-label">
      <input
        type="checkbox"
        class="filters__checkbox"
        checked={meetingsStore.selectedGroups.includes(groupId)}
        change={() => meetingsStore.toggleGroup(groupId)}
      />
      <span class="filters__checkbox-text">{label}</span>
    </label>
  )
}
