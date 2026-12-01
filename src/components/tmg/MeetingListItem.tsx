import type { MeetingSummary } from '../../lib/meetings'
import meetingsStore from '../../stores/meetings-store'

/** One meeting in the sidebar list. */
export default function MeetingListItem({ meeting }: { meeting: MeetingSummary }) {
  return (
    <li>
      <button
        type="button"
        class={
          meetingsStore.selectedKey === meeting.key
            ? 'tmg-meeting-list__item tmg-meeting-list__item--active'
            : 'tmg-meeting-list__item'
        }
        click={() => meetingsStore.selectMeeting(meeting.key)}
      >
        <span class="tmg-meeting-list__item-date">{meeting.dateLabel}</span>
        <span class="tmg-meeting-list__item-group">{meeting.groupLabel}</span>
      </button>
    </li>
  )
}
